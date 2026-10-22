// src/app/terms/page.tsx
import { redirect } from 'next/navigation';

export default function LegacyTermsRedirect() {
  redirect('/terms-of-service');
}