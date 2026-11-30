import type { ReactNode } from "react";

const ease = "duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]";

function SwapLabel({ children }: { children: ReactNode }) {
  return (
    <span className="relative block overflow-hidden leading-none">
      <span className={`block py-px transition-transform ${ease} group-hover:-translate-y-full`}>
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-full block py-px transition-transform ${ease} group-hover:-translate-y-full`}
      >
        {children}
      </span>
    </span>
  );
}

const pill =
  "group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full px-6 text-[14px] font-medium";

export function FillLink({
  href,
  children,
  className = "",
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a href={href} onClick={onClick} className={`${pill} bg-accent text-white ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-white/80 transition-transform ${ease} group-hover:scale-x-100`}
      />
      <SwapLabel>{children}</SwapLabel>
    </a>
  );
}

export function FillButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button type="submit" className={`${pill} cursor-pointer bg-accent text-white ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-white/80 transition-transform ${ease} group-hover:scale-x-100`}
      />
      <SwapLabel>{children}</SwapLabel>
    </button>
  );
}

export function OutlineLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={`${pill} border border-white/25 text-ink ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-0 bg-accent transition-[width] ${ease} group-hover:w-full`}
      />
      <span className={`relative z-10 transition-colors ${ease} group-hover:text-white`}>
        <SwapLabel>{children}</SwapLabel>
      </span>
    </a>
  );
}

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={`group inline-flex h-12 flex-col justify-center text-[14px] text-ink ${className}`}>
      <SwapLabel>{children}</SwapLabel>
      <span aria-hidden="true" className="relative mt-1 block h-px w-full bg-white/20">
        <span className={`absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-accent transition-transform ${ease} group-hover:scale-x-100`} />
      </span>
    </a>
  );
}
