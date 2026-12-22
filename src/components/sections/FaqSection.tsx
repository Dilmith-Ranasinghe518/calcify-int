import type { ReactNode } from "react";
import type { FaqItem } from "@/lib/content";
import styles from "./FaqSection.module.css";

export default function FaqSection({
  index,
  eyebrow = "FAQ",
  subtitle = "Direct answers",
  heading,
  accent,
  items,
  id = "faq",
  compact = false,
}: {
  index?: string;
  eyebrow?: string;
  subtitle?: string;
  heading: string;
  accent?: string;
  items: FaqItem[];
  id?: string;
  compact?: boolean;
}) {
  const titleNode: ReactNode = accent ? (
    <>
      {heading} <em>{accent}</em>
    </>
  ) : (
    heading
  );

  return (
    <section
      id={id}
      className={`${styles.section} ${compact ? styles.compact : ""}`}
      data-lattice="calm"
    >
      {index && (
        <div className="section-topline">
          <span>
            {index} / {eyebrow}
          </span>
          <span>{subtitle}</span>
        </div>
      )}

      <div className={styles.inner}>
        <h2 className={styles.heading}>{titleNode}</h2>
        <div className={styles.grid}>
          {items.map((item) => (
            <article key={item.question} className={styles.item}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
