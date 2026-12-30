import { cn } from "@/lib/utils";

/** The file is already small and sized for its largest use, so it skips next/image. */
export function LogoMark({ className, lazy = false }: { className?: string; lazy?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.webp"
      alt=""
      width={320}
      height={135}
      loading={lazy ? "lazy" : undefined}
      className={cn("h-auto", className)}
    />
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 max-[359px]:gap-2">
      <LogoMark className="w-9 max-[359px]:w-7" />
      <span className="font-heading text-[1.0625rem] font-bold max-[359px]:text-[0.9375rem] tracking-tight">MyAgentMarket</span>
    </span>
  );
}
