import Link from "next/link";
import SubHero from "./SubHero";
import RevealText from "@/components/motion/RevealText";
import Spotlight from "@/components/motion/Spotlight";
import Reveal from "@/components/ui/Reveal";
import ServiceVisual, { type VisualKind } from "@/components/home/ServiceVisual";
import FaqSection from "@/components/sections/FaqSection";
import Process from "@/components/home/Process";
import ClosingCta from "@/components/home/ClosingCta";
import { pageFaqs, services } from "@/lib/content";
import styles from "./pages.module.css";

const VISUAL: Record<string, VisualKind> = {
  erp: "erp",
  web: "web",
  ai: "ai",
  mobile: "mobile",
  cloud: "cloud",
  security: "security",
  transformation: "transformation",
  data: "data",
  qa: "qa",
};

export default function ServicesPage() {
  return (
    <div className="studio-subpage">
      <SubHero
        index="01"
        eyebrow="Services"
        label="Software development services"
        lines={["Software ", <em key="em">development services</em>]}
        intro="Calcify International provides nine software engineering disciplines from Colombo, Sri Lanka for clients locally and worldwide — spanning custom ERP, web and mobile apps, AI, cloud, cybersecurity, data analytics, QA and digital transformation."
        aside={
          <nav className={styles.jump} aria-label="Jump to a service">
            {services.map((s) => (
              <Link key={s.slug} href={`#${s.slug}`}>
                {s.title.replace(" Development", "").replace(" Services", "")}
              </Link>
            ))}
          </nav>
        }
      />

      <section className={styles.block} data-lattice="grid">
        <div className="section-topline">
          <span>02 / Capabilities</span>
          <span>Strategy · Design · Engineering</span>
        </div>
        <RevealText
          className={styles.blockTitle}
          label="What we can take off your plate."
          lines={["What we can take", <span key="2">off your <em>plate.</em></span>]}
        />

        <div className={styles.serviceList}>
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={60}>
              <Spotlight className={styles.service} id={s.slug}>
                <div className={styles.serviceCopy}>
                  <span className={styles.cardIndex}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <Link href={s.path} className="text-link">
                    Explore {s.title.toLowerCase()} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className={`${styles.serviceVisual} theme-dark`} aria-hidden="true">
                  <ServiceVisual kind={VISUAL[s.slug]} />
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <FaqSection
        index="03"
        eyebrow="FAQ"
        subtitle="Scope & delivery"
        heading="Service"
        accent="questions."
        items={pageFaqs.services}
      />
      <Process index="04" />
      <ClosingCta index="05" />
    </div>
  );
}
