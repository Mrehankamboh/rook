const corner = "pointer-events-none absolute z-[3] h-3.5 w-3.5 border-ink/35";

function Frame() {
  return (
    <>
      <span className={`${corner} left-3 top-3 border-l border-t`} />
      <span className={`${corner} right-3 top-3 border-r border-t`} />
      <span className={`${corner} bottom-3 left-3 border-b border-l`} />
      <span className={`${corner} bottom-3 right-3 border-r border-b`} />
    </>
  );
}

export function Plate({
  variant = 1,
  label,
  className = "",
}: {
  variant?: 1 | 2 | 3 | 4 | 5;
  label?: string;
  className?: string;
}) {
  return (
    <div className={`relative isolate overflow-hidden bg-[#100e0c] ${className}`}>
      <div className="grain pointer-events-none absolute inset-0 z-[2]" />
      <Frame />
      {variant === 1 && (
        <>
          <div className="absolute top-[10%] left-[8%] h-[48%] w-[58%] bg-[#1c1916]" />
          <div className="plate-drift absolute top-[8%] right-[16%] h-[78%] w-[9%] bg-accent" />
          <div className="absolute bottom-[18%] left-[8%] h-px w-[46%] bg-ink/50" />
        </>
      )}
      {variant === 2 && (
        <>
          <div className="absolute top-[14%] left-[12%] h-[42%] w-[42%] bg-[#1c1916]" />
          <div className="plate-drift absolute right-[12%] bottom-[12%] h-[22%] w-[22%] bg-accent" />
          <div className="absolute top-[64%] left-[12%] h-px w-[40%] bg-ink/40" />
        </>
      )}
      {variant === 3 && (
        <>
          <div className="absolute inset-x-0 top-[18%] h-[18%] bg-[#1c1916]" />
          <div className="plate-drift absolute inset-x-[10%] top-[46%] h-[7%] bg-accent" />
          <div className="absolute inset-x-0 bottom-[16%] h-[14%] bg-[#1c1916]" />
        </>
      )}
      {variant === 4 && (
        <>
          <div className="absolute top-[28%] left-[-8%] h-[26%] w-[120%] origin-left -rotate-6 bg-[#1c1916]" />
          <div className="plate-drift absolute top-[16%] left-[18%] h-[68%] w-[8%] bg-accent" />
          <div className="absolute right-[12%] bottom-[14%] h-16 w-16 border border-ink/30" />
        </>
      )}
      {variant === 5 && (
        <>
          <div className="absolute top-[12%] left-[18%] h-[76%] w-px bg-ink/40" />
          <div className="plate-drift absolute top-[8%] left-[28%] h-[84%] w-[14%] bg-accent" />
          <div className="absolute bottom-[16%] left-[50%] h-[28%] w-[32%] bg-[#1c1916]" />
        </>
      )}
      {label ? (
        <span className="absolute bottom-4 left-4 z-[3] text-[11px] tracking-[0.22em] text-ink/75">
          {label}
        </span>
      ) : null}
    </div>
  );
}
