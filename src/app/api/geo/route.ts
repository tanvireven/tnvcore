import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // Vercel automatically injects this header in production
  const country = request.headers.get('x-vercel-ip-country') || null;
  const defaultLang = country === 'BD' ? 'bn' : country ? 'en' : null;

  return NextResponse.json(
    {
      country,
      defaultLang,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}