import { NextResponse } from 'next/server';
import { contactEmail } from '@/config/contact';
import { contactFormSchema } from '@/lib/validations/contact';

export async function POST(request: Request) {
  try {
    const body = await request.json();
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
    const submittedAt = new Date().toUTCString();

    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    const hasWeb3Forms = Boolean(
      web3FormsKey &&
        web3FormsKey.trim() !== '' &&
        web3FormsKey !== 'YOUR_WEB3FORMS_ACCESS_KEY'
    );
    const hasWebhook = Boolean(webhookUrl && webhookUrl.startsWith('http'));

    // 1. If WEB3FORMS_ACCESS_KEY is configured in .env.local, use Web3Forms
    if (hasWeb3Forms && web3FormsKey) {
      const w3Response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey.trim(),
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
      });

      const w3Result = await w3Response.json();
      if (w3Response.ok && w3Result.success) {
        return NextResponse.json(
          {
            ok: true,
            message:
              `Thank you! Your inquiry has been delivered to ${contactEmail}. We will review your workflow requirements and reply shortly.`,
          },
          { status: 200 }
        );
      }
    }

   // 2. If CONTACT_WEBHOOK_URL (Google Apps Script) is configured, use it
    if (hasWebhook && webhookUrl) {
      const hookResponse = await fetch(webhookUrl.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        redirect: 'follow',
        body: JSON.stringify({
          source: 'tnvcore-website',
          submittedAt,
          receiverEmail: 'tnvcore@gmail.com',
          inquiry: parsed.data,
        }),
      });

      const rawText = await hookResponse.text();
      let hookData: {
        ok?: boolean;
        error?: string;
        sheetError?: string | null;
        ownerEmailError?: string | null;
      } | null = null;

      try {
        hookData = JSON.parse(rawText);
      } catch {
        // Google returned an HTML page (usually a Sign-In page because "Who has access" is not set to "Anyone")
        console.error('Apps Script returned non-JSON:', rawText.slice(0, 300));
        return NextResponse.json(
          {
            ok: false,
            code: 'WEBHOOK_AUTH_ERROR',
            message:
              'Google Apps Script returned an HTML page instead of JSON. Check that your Web App deployment has "Who has access" set to "Anyone" and that CONTACT_WEBHOOK_URL ends in /exec.',
          },
          { status: 502 }
        );
      }

      if (hookResponse.ok && hookData?.ok) {
        return NextResponse.json(
          {
            ok: true,
            message:
              'Thank you! Your inquiry has been logged and delivered to tnvcore@gmail.com.',
          },
          { status: 200 }
        );
      }

      console.error('Apps Script reported failure:', hookData);
      return NextResponse.json(
        {
          ok: false,
          code: 'WEBHOOK_FAILED',
          message:
            hookData?.error ||
            hookData?.ownerEmailError ||
            hookData?.sheetError ||
            'Google Apps Script failed to process the inquiry.',
        },
        { status: 502 }
      );
    }

    // 3. Zero-Config Default: Deliver directly to the contact email via FormSubmit AJAX.
    // (No API key or App Password required; first submission sends an activation email.)
    const formSubmitResponse = await fetch(
      `https://formsubmit.co/ajax/${contactEmail}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
          Referer: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000/',
        },
        body: JSON.stringify({
          _subject: `[TNVCore Inquiry] ${service} — ${company ? `${company} (${name})` : name}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
          Name: name,
          Work_Email: email,
          Company: company || 'Not provided',
          Service_of_Interest: service,
          Operational_Problem_Description: problemDescription,
          Submitted_At_UTC: submittedAt,
        }),
      }
    );

    const fsResult = await formSubmitResponse.json().catch(() => null);

    if (
      formSubmitResponse.ok &&
      (fsResult?.success === 'true' || fsResult?.success === true)
    ) {
      return NextResponse.json(
        {
          ok: true,
          message:
            `Thank you! Your inquiry has been sent to ${contactEmail}. We will review your workflow requirements and reply shortly.`,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        code: 'UPSTREAM_ERROR',
        message:
          fsResult?.message ||
          `Unable to dispatch email right now. Please email us directly at ${contactEmail}.`,
      },
      { status: 502 }
    );
  } catch (error) {
    console.error('Error in /api/contact:', error);
    return NextResponse.json(
      {
        ok: false,
        code: 'DELIVERY_ERROR',
        message:
          `Unable to send inquiry right now. Please email us directly at ${contactEmail}.`,
      },
      { status: 500 }
    );
  }
}
