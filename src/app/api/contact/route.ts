import { NextResponse } from 'next/server';
import { contactEmail } from '@/config/contact';
import { contactFormSchema } from '@/lib/validations/contact';

const MAX_REQUEST_BODY_BYTES = 16 * 1024;
const UPSTREAM_TIMEOUT_MS = 25_000;

export const maxDuration = 30;

function isLoopbackHostname(hostname: string) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

class ContactRequestError extends Error {
  constructor(
    readonly status: 400 | 413 | 415,
    message: string
  ) {
    super(message);
  }
}

function errorResponse(code: string, message: string, status: number) {
  return NextResponse.json({ ok: false, code, message }, { status });
}

async function readJsonBody(request: Request): Promise<unknown> {
  const contentType = request.headers
    .get('content-type')
    ?.split(';')[0]
    ?.trim()
    .toLowerCase();

  if (contentType !== 'application/json') {
    throw new ContactRequestError(
      415,
      'This endpoint accepts JSON requests only.'
    );
  }

  const contentLength = request.headers.get('content-length');
  if (
    contentLength !== null &&
    Number.isFinite(Number(contentLength)) &&
    Number(contentLength) > MAX_REQUEST_BODY_BYTES
  ) {
    throw new ContactRequestError(413, 'The submitted form is too large.');
  }

  const reader = request.body?.getReader();
  if (!reader) {
    throw new ContactRequestError(400, 'A request body is required.');
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_REQUEST_BODY_BYTES) {
        await reader.cancel();
        throw new ContactRequestError(413, 'The submitted form is too large.');
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return JSON.parse(text);
  } catch {
    throw new ContactRequestError(400, 'The request body must be valid JSON.');
  }
}

export async function POST(request: Request) {
  try {
    let siteOrigin: string;
    try {
      siteOrigin = new URL(
        process.env.NEXT_PUBLIC_SITE_URL || request.url
      ).origin;
    } catch {
      return errorResponse(
        'CONFIGURATION_ERROR',
        'The website URL is not configured correctly.',
        500
      );
    }

    const origin = request.headers.get('origin');
    if (origin) {
      try {
        const requestOrigin = new URL(origin);
        const configuredOrigin = new URL(siteOrigin);
        const isLocalLoopbackAlias =
          isLoopbackHostname(requestOrigin.hostname) &&
          isLoopbackHostname(configuredOrigin.hostname) &&
          requestOrigin.protocol === configuredOrigin.protocol &&
          requestOrigin.port === configuredOrigin.port;

        if (
          requestOrigin.origin !== configuredOrigin.origin &&
          !isLocalLoopbackAlias
        ) {
          return errorResponse(
            'ORIGIN_NOT_ALLOWED',
            'This request origin is not allowed.',
            403
          );
        }
      } catch {
        return errorResponse(
          'ORIGIN_NOT_ALLOWED',
          'This request origin is not allowed.',
          403
        );
      }
    }

    let body: unknown;
    try {
      body = await readJsonBody(request);
    } catch (error) {
      if (error instanceof ContactRequestError) {
        return errorResponse('INVALID_REQUEST', error.message, error.status);
      }
      throw error;
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          code: 'VALIDATION_ERROR',
          message: 'Please check the highlighted form fields.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, company, service, problemDescription } = parsed.data;
    const inquiry = { name, email, company, service, problemDescription };
    const submittedAt = new Date().toUTCString();

    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    const hasWeb3Forms = Boolean(
      web3FormsKey && web3FormsKey !== 'YOUR_WEB3FORMS_ACCESS_KEY'
    );
    const configuredWebhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    let webhookUrl: URL | undefined;

    if (configuredWebhookUrl && !hasWeb3Forms) {
      try {
        webhookUrl = new URL(configuredWebhookUrl);
      } catch {
        return errorResponse(
          'CONFIGURATION_ERROR',
          'The contact webhook URL is not configured correctly.',
          500
        );
      }

      if (
        webhookUrl.protocol !== 'https:' ||
        webhookUrl.username ||
        webhookUrl.password
      ) {
        return errorResponse(
          'CONFIGURATION_ERROR',
          'The contact webhook must use HTTPS and must not contain credentials.',
          500
        );
      }
    }

    if (hasWeb3Forms && web3FormsKey) {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `[TNVCore Inquiry] ${service} — ${company ? `${company} (${name})` : name}`,
          from_name: 'TNVCore Website',
          name,
          email,
          replyto: email,
          company: company || 'Not provided',
          service,
          message: problemDescription,
          submitted_at: submittedAt,
        }),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      const result = await response.json().catch(() => null);
      if (response.ok && result?.success) {
        return NextResponse.json(
          {
            ok: true,
            message: `Thank you! Your inquiry has been delivered to ${contactEmail}. We will review your workflow requirements and reply shortly.`,
          },
          { status: 200 }
        );
      }

      console.error('Web3Forms rejected contact inquiry:', response.status);
      return errorResponse(
        'UPSTREAM_ERROR',
        'Unable to dispatch your inquiry right now. Please try again later.',
        502
      );
    }

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'tnvcore-website',
          submittedAt,
          receiverEmail: contactEmail,
          inquiry,
        }),
        redirect: 'error',
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      if (response.ok) {
        return NextResponse.json(
          {
            ok: true,
            message: `Thank you! Your inquiry has been logged and delivered to ${contactEmail}.`,
          },
          { status: 200 }
        );
      }

      console.error('Contact webhook rejected inquiry:', response.status);
      return errorResponse(
        'UPSTREAM_ERROR',
        'Unable to dispatch your inquiry right now. Please try again later.',
        502
      );
    }

    const formSubmitResponse = await fetch(
      `https://formsubmit.co/ajax/${contactEmail}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: siteOrigin,
          Referer: `${siteOrigin}/`,
        },
        body: JSON.stringify({
          _subject: `[TNVCore Inquiry] ${service} — ${company ? `${company} (${name})` : name}`,
          _replyto: email,
          _template: 'table',
          Name: name,
          Work_Email: email,
          Company: company || 'Not provided',
          Service_of_Interest: service,
          Operational_Problem_Description: problemDescription,
          Submitted_At_UTC: submittedAt,
        }),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      }
    );

    const formSubmitResult = await formSubmitResponse.json().catch(() => null);
    if (
      formSubmitResponse.ok &&
      (formSubmitResult?.success === 'true' || formSubmitResult?.success === true)
    ) {
      return NextResponse.json(
        {
          ok: true,
          message: `Thank you! Your inquiry has been sent to ${contactEmail}. We will review your workflow requirements and reply shortly.`,
        },
        { status: 200 }
      );
    }

    return errorResponse(
      'UPSTREAM_ERROR',
      formSubmitResult?.message ||
        `Unable to dispatch email right now. Please email us directly at ${contactEmail}.`,
      502
    );
  } catch (error) {
    console.error('Error in /api/contact:', error);
    const isUpstreamTimeout =
      error instanceof Error && error.name === 'TimeoutError';

    return NextResponse.json(
      {
        ok: false,
        code: isUpstreamTimeout ? 'UPSTREAM_TIMEOUT' : 'DELIVERY_ERROR',
        message: isUpstreamTimeout
          ? `The email provider did not confirm delivery in time. Please email us directly at ${contactEmail} before retrying to avoid a duplicate inquiry.`
          : `Unable to send inquiry right now. Please email us directly at ${contactEmail}.`,
      },
      { status: isUpstreamTimeout ? 504 : 500 }
    );
  }
}
