import { LineReveal, RefreshWord } from "@/components/motion/LineReveal";
import { navLinks } from "@/lib/content";
import { FillLink } from "@/components/ui/Buttons";

const ease = "duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#100e0c]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/footer-bg.jpg"
        alt=""
        width={1920}
        height={1080}
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[center_top] sm:w-[68%] sm:object-right"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#100e0c_0%,rgba(16,14,12,0.92)_70%,rgba(16,14,12,0.55)_100%)] sm:bg-[linear-gradient(90deg,#100e0c_0%,#100e0c_34%,rgba(16,14,12,0.82)_56%,rgba(16,14,12,0.28)_100%)]"
      />
      <div className="relative z-10 mx-auto grid frame gap-12 px-4 py-16 sm:px-8 sm:py-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-28">
        <div className="lg:col-span-6">
          <p className="type-kicker text-muted">
            <LineReveal>Footer</LineReveal>
          </p>
          <h2 className="type-title mt-4 max-w-xl">
            <LineReveal>The next brief</LineReveal>
            <LineReveal delay={0.08}>
              starts <span className="text-accent italic">here.</span>
            </LineReveal>
          </h2>
          <p className="type-lead mt-5 max-w-sm text-muted">
            <LineReveal delay={0.14}>
              Share the outline. We reply within two working days and keep the first conversation short.
            </LineReveal>
          </p>
          <div className="mt-8">
            <FillLink href="#contact">Write to the studio</FillLink>
          </div>
        </div>

        <div className="md:col-span-1 lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8">
          <p className="type-kicker text-muted">
            <LineReveal>Visit</LineReveal>
          </p>
          <a
            href="mailto:hello@rook.studio"
            className="mt-4 block font-serif text-[clamp(1.25rem,2vw,1.7rem)] tracking-[-0.03em] break-words transition-colors duration-300 hover:text-accent"
          >
            <LineReveal>hello@rook.studio</LineReveal>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            <LineReveal>Lisbon</LineReveal>
            <LineReveal delay={0.06}>New work, {year}</LineReveal>
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2 lg:col-span-3">
          <p className="type-kicker text-muted">
            <LineReveal>Index</LineReveal>
          </p>
          <ul className="mt-4 flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-white/10">
                <a
                  href={link.href}
                  className="group flex items-center justify-between py-3 text-sm text-muted"
                >
                  <span className="relative">
                    <LineReveal inline>{link.label}</LineReveal>
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform ${ease} group-hover:scale-x-100`}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-accent transition-transform ${ease} group-hover:translate-x-1`}
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-bg/80 px-4 backdrop-blur-md sm:px-8 lg:px-12">
        <p className="flex justify-center font-serif text-[clamp(3.4rem,20vw,11rem)] leading-[0.8] tracking-[-0.06em] text-ink min-[1920px]:text-[clamp(9rem,16vw,15rem)] min-[2560px]:text-[clamp(11rem,13vw,18rem)]">
          <RefreshWord text="ROOK" accentAt={3} mode="view" rule />
        </p>
      </div>

      <div className="type-kicker relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-bg px-4 py-4 text-muted sm:px-8 lg:px-12">
        <p>
          <LineReveal inline>© {year} ROOK</LineReveal>
        </p>
        <a href="#top" className="transition-colors duration-300 hover:text-ink">
          <LineReveal inline>Back to top</LineReveal>
        </a>
      </div>
    </footer>
  );
}
