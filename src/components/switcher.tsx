import type { ReactNode } from "react";

export type SwitcherItem = { id: string; label: string; content: ReactNode };

/**
 * Shows one panel at a time. It is radio buttons and CSS (see .switcher in
 * globals.css), so it needs no JavaScript. Supports up to three items.
 */
export function Switcher({ name, legend, items }: { name: string; legend: string; items: SwitcherItem[] }) {
  return (
    <div className="switcher">
      <fieldset className="mx-auto grid h-13 w-full max-w-sm auto-cols-fr grid-flow-col rounded-full bg-muted p-1">
        <legend className="sr-only">{legend}</legend>
        {items.map((item, index) => (
          <label
            key={item.id}
            className="relative grid cursor-pointer place-items-center rounded-full text-[0.9375rem] font-medium text-muted-foreground transition-colors hover:text-foreground has-checked:bg-card has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
          >
            <input type="radio" name={name} value={item.id} defaultChecked={index === 0} className="sr-only" />
            {item.label}
          </label>
        ))}
      </fieldset>
      <div className="switcher-panels mt-8 grid grid-cols-1 sm:mt-10">
        {items.map((item) => (
          <div key={item.id} role="group" aria-label={item.label}>
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
