import type { Metadata } from "next";
import Link from "next/link";
import { brand, services } from "@/lib/content";
import styles from "@/components/pages/pages.module.css";

// Replaces Next's default 404, which injects a white body background and
// offers no way back into the site.
export const metadata: Metadata = {
  title: `Page not found | ${brand.name}`,
  robots: { index: false, follow: true },
};

const ways = [
  { href: "/", label: "Home" },
  { href: "/services", label: "All services" },
  { href: "/guides", label: "Engineering guides" },
  { href: "/about", label: "About Calcify" },
];

export default function NotFound() {
  return (
    <article className="studio-subpage">
      <header className={styles.detailHero} data-lattice="drift">
        <p className="eyebrow">Error 404</p>
        <h1 className={styles.detailTitle}>
          This page <em>isn&rsquo;t here.</em>
        </h1>
        <p>
          The link may be old or mistyped. Try one of the pages below, or tell us what you were looking for and
          we&rsquo;ll point you to it.
        </p>
        <Link href="/contact" className="btn btn-primary">
          Contact us <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>Where to next</h2>
        <ul className={styles.detailLinks}>
          {ways.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="text-link">
                {label} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.detailSection} data-lattice="calm">
        <h2>Popular services</h2>
        <ul className={styles.detailLinks}>
          {services.slice(0, 6).map(({ path, title }) => (
            <li key={path}>
              <Link href={path} className="text-link">
                {title} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
