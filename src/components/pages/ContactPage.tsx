"use client";

import { AnimatePresence, m } from "framer-motion";
import { startTransition, useActionState, useEffect, useState, type FormEvent } from "react";
import SubHero from "./SubHero";
import { sendEnquiry } from "@/app/contact/actions";
import Magnetic from "@/components/motion/Magnetic";
import FaqSection from "@/components/sections/FaqSection";
import { brand, contactSteps, pageFaqs } from "@/lib/content";
import { BUDGETS, INTERESTS, type EnquiryState } from "@/lib/enquiry";
import { getRecaptchaToken, RECAPTCHA_SITE_KEY } from "@/lib/recaptcha";
import { trackEvent } from "@/lib/analytics";
import Script from "next/script";
import styles from "./pages.module.css";

const DirectContact = () => (
  <>
    <a href={`mailto:${brand.email}`}>email us directly</a> or{" "}
    <a href={brand.whatsapp} target="_blank" rel="noreferrer">
      message us on WhatsApp
    </a>
  </>
);

/**
 * Contact. The form posts to a Server Action, which alerts the team and sends
 * the visitor a confirmation. If sending fails the page says so and offers
 * other ways to reach us, rather than claiming the message was delivered.
 */
export default function ContactPage() {
  const [interests, setInterests] = useState<string[]>([]);
  const [budget, setBudget] = useState<string | null>(null);
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const errors = state.status === "invalid" ? state.errors : {};

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("interest");
    if (requested && INTERESTS.includes(requested)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- prefill chip from client query string
      setInterests((prev) => (prev.includes(requested) ? prev : [...prev, requested]));
    }
  }, []);

  // Conversion: fires once per successful enquiry (each send returns a new state object).
  useEffect(() => {
    if (state.status !== "sent") return;
    trackEvent("generate_lead", {
      form_name: "contact",
      interests: interests.join(", ") || undefined,
      budget: budget ?? undefined,
    });
    // Only the send result should trigger this, not later chip changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const toggle = (v: string) => setInterests((list) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]));

  // Dispatching by hand keeps what they typed if there's an error; a plain
  // `action` submit would clear the form. `action` stays on the <form> so an
  // early submit, before the page has hydrated, still posts safely.
  const [verifying, setVerifying] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setVerifying(true);
    data.set("recaptcha", await getRecaptchaToken());
    setVerifying(false);
    startTransition(() => action(data));
  };
  const busy = pending || verifying;

  return (
    <div className="studio-subpage">
      {/* Loaded on this page only — it's the only form on the site. */}
      {RECAPTCHA_SITE_KEY && (
        <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />
      )}
      <SubHero
        index="01"
        eyebrow="Contact"
        label="Start your software project."
        lines={["Start your", <em key="em">software project.</em>]}
        intro="Tell Calcify International in Colombo what you're trying to change. We'll come back with a point of view, a practical path forward and a written scope and quote for your team in Sri Lanka or worldwide."
      />

      <section className={styles.contact} data-lattice="calm">
        <div className={styles.contactSide}>
          <div className="section-topline">
            <span>02 / Start a conversation</span>
          </div>
          <h2>
            Bring us the <em>hard part.</em>
          </h2>
          <ol className={styles.next}>
            {contactSteps.map(({ title, body }, i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className={styles.details} data-touch-pad>
            <div>
              <dt>Location &amp; Hours</dt>
              <dd>
                {brand.location} ({brand.timezone}) · APAC, UK/EU &amp; US overlap
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${brand.phone.replace(/\s/g, "")}`}>{brand.phone}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={brand.whatsapp} target="_blank" rel="noreferrer">
                  Message us ↗
                </a>
              </dd>
            </div>
            <div>
              <dt>Facebook</dt>
              <dd>
                <a href={brand.facebook} target="_blank" rel="noopener noreferrer me">
                  Follow us ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {state.status === "sent" ? (
          <m.div
            className={`${styles.form} ${styles.success}`}
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span aria-hidden="true" className={styles.successMark}>
              ✓
            </span>
            <h3>
              Message <em>sent.</em>
            </h3>
            {state.confirmed ? (
              <p>
                We&apos;ve emailed a confirmation to <strong>{state.email}</strong>. If you can&apos;t see it, check your
                spam folder.
              </p>
            ) : (
              <p>Your enquiry has reached the team, and we&apos;ll be in touch soon.</p>
            )}
            <p>
              Need us sooner? You can <DirectContact />.
            </p>
          </m.div>
        ) : (
          <form className={styles.form} action={action} onSubmit={submit}>
            {/* Honeypot: hidden from people, irresistible to bots. */}
            <div className={styles.trap} aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className={styles.row2}>
              <label className={styles.field}>
                <span>Your name</span>
                <input
                  name="name"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder="Jane Perera"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <small className={styles.fieldError}>{errors.name}</small>}
              </label>
              <label className={styles.field}>
                <span>Work email</span>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="jane@company.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <small className={styles.fieldError}>{errors.email}</small>}
              </label>
            </div>
            <label className={styles.field}>
              <span>Company</span>
              <input name="company" maxLength={160} autoComplete="organization" placeholder="Optional" />
            </label>

            <fieldset className={styles.chips}>
              <legend>What can we help with?</legend>
              {INTERESTS.map((v) => (
                <button key={v} type="button" aria-pressed={interests.includes(v)} onClick={() => toggle(v)}>
                  {v}
                </button>
              ))}
              {interests.map((v) => (
                <input key={v} type="hidden" name="interests" value={v} />
              ))}
            </fieldset>

            <fieldset className={styles.chips}>
              <legend>Rough budget</legend>
              {BUDGETS.map((v) => (
                <button key={v} type="button" aria-pressed={budget === v} onClick={() => setBudget(budget === v ? null : v)}>
                  {v}
                </button>
              ))}
              {budget && <input type="hidden" name="budget" value={budget} />}
            </fieldset>

            <label className={styles.field}>
              <span>Tell us about it</span>
              <textarea
                name="message"
                required
                maxLength={4000}
                rows={5}
                placeholder="The product, the problem or the opportunity."
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <small className={styles.fieldError}>{errors.message}</small>}
            </label>

            <div className={styles.submitRow}>
              <Magnetic>
                <button type="submit" className="btn btn-primary btn-lg" disabled={busy}>
                  {busy ? "Sending…" : "Send enquiry"} <span aria-hidden="true">↗</span>
                </button>
              </Magnetic>
              <small>You&apos;ll get a confirmation by email.</small>
            </div>

            {/* reCAPTCHA's badge is hidden (globals.css), so Google requires this notice instead. */}
            <small className={styles.recaptchaNote}>
              This site is protected by reCAPTCHA and the Google{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> and{" "}
              <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">Terms of Service</a> apply.
            </small>

            <AnimatePresence>
              {(state.status === "failed" || state.status === "limited" || state.status === "unverified") && (
                <m.p
                  className={styles.alert}
                  role="alert"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {state.status === "failed"
                    ? "Sorry, your message didn't go through. "
                    : state.status === "unverified"
                      ? "We couldn't confirm this message was sent by a person. Please try again, or turn off any blocker for this page. "
                      : "That's a few messages in a short time, so please try again later. "}
                  You can also <DirectContact />.
                </m.p>
              )}
            </AnimatePresence>
          </form>
        )}
      </section>

      <FaqSection
        index="03"
        eyebrow="FAQ"
        subtitle="Project enquiries"
        heading="Before you"
        accent="write."
        items={pageFaqs.contact}
      />
    </div>
  );
}
