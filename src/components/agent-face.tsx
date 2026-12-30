import { cn } from "@/lib/utils";

/** One arch of the logo's "m": a small agent with pixel eyes. */
export function AgentFace({
  className,
  missing = false,
}: {
  className?: string;
  /** Draws a dashed outline with no eyes: an agent nobody has found yet. */
  missing?: boolean;
}) {
  return (
    <svg viewBox="0 0 48 42" fill="none" aria-hidden="true" className={cn("text-primary", className)}>
      {missing ? (
        <path
          d="M3.5 36V24a20.5 20.5 0 0 1 41 0v12a4.5 4.5 0 0 1-9 0V24a11.5 11.5 0 0 0-23 0v12a4.5 4.5 0 0 1-9 0Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
      ) : (
        <>
          <path d="M8 36V24a16 16 0 0 1 32 0v12" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
          <path d="M17 23h5v5h-5zM26 23h5v5h-5z" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
