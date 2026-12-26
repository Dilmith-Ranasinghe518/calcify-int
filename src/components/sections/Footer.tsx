import Link from "next/link";
import { footer, brand, socials } from "@/lib/content";
import Wordmark from "@/components/ui/Wordmark";
import BackToTop from "@/components/ui/BackToTop";
import CookieSettingsButton from "@/components/ui/CookieSettingsButton";

export default function Footer() {
  return (
    <footer className="site-footer border-t border-line px-6 pt-16 sm:pt-20" data-lattice="calm">
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_2fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" aria-label={`${brand.name} — home`}>
              <Wordmark size="sm" />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted">{footer.tagline}</p>
            <ul className="mt-6 footer-list">
              <li>
                <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="text-sm text-muted transition-colors hover:text-signal">
                  {brand.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="text-sm break-all text-muted transition-colors hover:text-signal">
                  {brand.email}
                </a>
              </li>
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="text-sm text-muted transition-colors hover:text-signal"
                  >
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns. Phones: Company | Explore side by side, then the
              long Services list underneath in two columns, so the footer is
              about one screen instead of three. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {footer.columns.map((column) => {
              const wide = column.links.length > 7;
              return (
              <nav
                key={column.heading}
                aria-label={column.heading}
                className={wide ? "col-span-2 order-last sm:order-none sm:col-span-1" : undefined}
              >
                <p className="eyebrow mb-5">{column.heading}</p>
                <ul className={wide ? "footer-list grid grid-cols-2 gap-x-6 sm:grid-cols-1" : "footer-list"}>
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.label}`}>
                      <Link href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              );
            })}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="eyebrow">{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:justify-end">
            <CookieSettingsButton />
            <BackToTop />
          </div>
        </div>
      </div>

      {/* The sign-off: the wordmark at full bleed, sinking into the page edge. */}
      <div aria-hidden="true" className="footer-giant">
        calcify<i />
      </div>
    </footer>
  );
}
