"use client";

import { FormEvent, useState } from "react";
import { LineReveal } from "@/components/motion/LineReveal";

type Errors = Partial<Record<"name" | "email" | "project" | "message", string>>;

const types = ["Identity", "Website", "Art direction", "Motion"] as const;

const fieldClass =
  "w-full rounded-2xl border border-white/10 bg-[#090807] px-4 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-accent";

const facts = [
  { label: "Reply", value: "Within two working days" },
  { label: "Studio", value: "Lisbon" },
  {
    label: "Email",
    value: (
      <a href="mailto:hello@rook.studio" className="break-words transition-colors duration-300 hover:text-accent">
        hello@rook.studio
      </a>
    ),
  },
];

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const project = String(data.get("project") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const next: Errors = {};
    if (name.length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email.";
    if (!project) next.project = "Choose a project type.";
    if (message.length < 8) next.message = "Tell us a little more.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/10 px-4 py-16 sm:scroll-mt-28 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
      <div className="frame mx-auto grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pt-2">
          <p className="type-kicker text-accent">
            <LineReveal>Contact</LineReveal>
          </p>
          <h2 className="type-title mt-4 max-w-[8ch]">
            <LineReveal>Start a</LineReveal>
            <LineReveal delay={0.08}>project.</LineReveal>
          </h2>
          <p className="type-lead mt-5 max-w-md text-muted">
            <LineReveal delay={0.12}>
              Tell us what you are making. We read every note and reply within two working days. If we are not the right studio, we will say so.
            </LineReveal>
          </p>
          <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8">
            {facts.map((item) => (
              <div key={item.label}>
                <dt className="type-kicker text-accent">
                  <LineReveal>{item.label}</LineReveal>
                </dt>
                <dd className="mt-2 text-base text-ink">
                  <LineReveal delay={0.06}>{item.value}</LineReveal>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[1.75rem] bg-white/10 p-px shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
            <div className="rounded-[calc(1.75rem-1px)] bg-[radial-gradient(90%_80%_at_100%_0%,rgba(213,39,45,0.14),transparent_46%),#141210] p-6 sm:p-9">
              {sent ? (
                <div>
                  <p className="type-kicker text-accent">
                    <LineReveal>Received</LineReveal>
                  </p>
                  <p className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-none tracking-[-0.03em]">
                    <LineReveal>
                      Message <span className="italic text-accent">noted.</span>
                    </LineReveal>
                  </p>
                  <p className="type-lead mt-4 max-w-md text-muted">
                    <LineReveal delay={0.08}>
                      We reply within two working days. If it is urgent, write to the studio directly.
                    </LineReveal>
                  </p>
                  <button
                    type="button"
                    className="mt-8 text-sm text-ink underline decoration-accent decoration-1 underline-offset-4"
                    onClick={() => setSent(false)}
                  >
                    Write another note
                  </button>
                </div>
              ) : (
                <form className="grid gap-5" noValidate onSubmit={onSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" name="name" error={errors.name} autoComplete="name" />
                    <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" />
                  </div>
                  <Field label="Company" name="company" autoComplete="organization" optional />
                  <div>
                    <label htmlFor="project" className="type-kicker mb-2 block text-muted">
                      <LineReveal>Project type</LineReveal>
                    </label>
                    <select
                      id="project"
                      name="project"
                      defaultValue=""
                      aria-invalid={errors.project ? true : undefined}
                      className={`${fieldClass} scheme-dark h-12`}
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      {types.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.project ? (
                      <span role="alert" className="mt-2 block text-sm text-accent">
                        {errors.project}
                      </span>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="message" className="type-kicker mb-2 block text-muted">
                      <LineReveal>Message</LineReveal>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="What are you making, and when do you need it?"
                      aria-invalid={errors.message ? true : undefined}
                      className={`${fieldClass} py-3`}
                    />
                    {errors.message ? (
                      <span role="alert" className="mt-2 block text-sm text-accent">
                        {errors.message}
                      </span>
                    ) : null}
                  </div>
                  <div>
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-sm text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      Send the note
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  autoComplete,
  optional = false,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  autoComplete?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="type-kicker mb-2 block text-muted">
        <LineReveal>
          {label}
          {optional ? <span className="tracking-normal text-muted/70 normal-case"> — optional</span> : null}
        </LineReveal>
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        className={`${fieldClass} h-12`}
      />
      {error ? (
        <span role="alert" className="mt-2 block text-sm text-accent">
          {error}
        </span>
      ) : null}
    </div>
  );
}
