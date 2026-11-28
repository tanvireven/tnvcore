# TNVCore

A bilingual (English and Bangla) marketing site for TNVCore's workflow automation, healthcare software, and business intelligence services. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

The development server is available at [http://localhost:3000](http://localhost:3000).

To test through Netlify's local proxy, run `netlify dev` instead of `npm run dev`. It starts Next.js on port 3001 and serves the site at [http://localhost:8888](http://localhost:8888), including the `/api/contact` route.

## Configuration

Set these values in `.env.local` or the deployment environment:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical HTTPS site URL; keep it aligned with the deployed domain. |
| `NEXT_PUBLIC_BOOKING_URL` | Optional external booking URL. Leave unset to route booking actions to the contact form. |
| `WEB3FORMS_ACCESS_KEY` | Optional server-side contact-delivery provider key. |
| `CONTACT_WEBHOOK_URL` | Optional HTTPS contact webhook, used when a Web3Forms key is not configured. |

If neither contact provider is configured, the API uses FormSubmit. A configured provider's delivery failure is returned to the visitor; the request is not silently sent through another provider.

Legal page defaults and optional public environment overrides are defined in `src/config/legal.ts`. Review those business and legal terms before publishing.

## Fonts

Bangla text uses locally hosted SolaimanLipi font files in `public/fonts`, under the SIL Open Font License 1.1. The license is included as `public/fonts/OFL.txt`; the source is [qnabangla/font-solaimanlipi](https://github.com/qnabangla/font-solaimanlipi/tree/3368b41a447294bd8b5b64ca546ec10f639d78fd).

## Checks

```bash
npm run lint
npm run build
npm run start
```

There is no automated test script configured in `package.json` yet.

## Deployment and security

- Use HTTPS in production and set `NEXT_PUBLIC_SITE_URL` to the exact public origin. Production responses include HSTS.
- Contact submissions are size-limited, validated on the server, checked against the configured site origin when an `Origin` header is supplied, and protected by a honeypot.
- The application has no shared rate-limit store. Configure rate limiting or a challenge such as Turnstile at the hosting, edge, or WAF layer before production.
- `CONTACT_WEBHOOK_URL` must use HTTPS and redirects are rejected. Keep provider credentials in server-side environment variables; do not expose them through `NEXT_PUBLIC_*`.
- Verify public claims about healthcare data controls, encryption, backups, consent, and clinical oversight against the actual deployed service and agreements.
