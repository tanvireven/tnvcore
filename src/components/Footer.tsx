import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050711] py-14 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-block text-xl font-extrabold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              TNV<span className="animated-gradient-text">Core</span>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              {siteConfig.supportingStatement}
            </p>
            <p className="mt-4 text-xs text-slate-400">
              <span className="font-semibold text-slate-200">Contact: </span>
              <a
                href={`mailto:${siteConfig.integrations.contactEmail}`}
                className="text-[#22D3EE] hover:underline"
              >
                {siteConfig.integrations.contactEmail}
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              Navigation
            </p>
            <ul className="mt-3 space-y-2.5 text-xs">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="transition-colors hover:text-[#22D3EE]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              Legal &amp; Policies
            </p>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-[#22D3EE]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="transition-colors hover:text-[#22D3EE]"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>© TNVCore. All rights reserved.</p>
          <p className="text-[11px] text-slate-400">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}