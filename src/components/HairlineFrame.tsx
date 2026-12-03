import React from "react";

interface HairlineFrameProps {
  children: React.ReactNode;
  className?: string;
  dashed?: boolean;
  dark?: boolean;
  corners?: "brackets" | "plus";
}

export function HairlineFrame({
  children,
  className = "",
  dashed = false,
  dark = false,
  corners = "brackets",
}: HairlineFrameProps) {
  const borderClass = dark
    ? "border-brand-ink-muted/25"
    : dashed
      ? "border-hairline border-dashed"
      : "border-brand/15";

  const bracketColor = dark ? "border-brand-ink-muted/70" : "border-brand/60";
  const tickClass = dark ? "text-brand-ink-muted/70" : "text-ink-muted/60";

  return (
    <div className={`relative border ${borderClass} ${className}`}>
      {corners === "brackets" ? (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t border-l ${bracketColor}`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t border-r ${bracketColor}`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b border-l ${bracketColor}`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b border-r ${bracketColor}`}
          />
        </>
      ) : (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-2.5 -left-1.5 font-mono text-xs leading-none select-none ${tickClass}`}
          >
            +
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-2.5 -right-1.5 font-mono text-xs leading-none select-none ${tickClass}`}
          >
            +
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-2.5 -left-1.5 font-mono text-xs leading-none select-none ${tickClass}`}
          >
            +
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-2.5 -right-1.5 font-mono text-xs leading-none select-none ${tickClass}`}
          >
            +
          </span>
        </>
      )}
      {children}
    </div>
  );
}
