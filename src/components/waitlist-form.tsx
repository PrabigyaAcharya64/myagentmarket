"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Google Apps Script web app that adds each sign-up to the Google Sheet. */
const endpoint =
  "https://script.google.com/macros/s/AKfycbwyBNLy_ng7e6vdB-dXw1ZBmdP3hupvU1m7gTBv2E8HPkcUZpVNeGuSERbh6Ekj3wtelw/exec";

// These values are what appears in the sheet's type column.
const types = ["List an agent", "Hire an agent", "Both"];

type Status = "idle" | "loading" | "success" | "invalid" | "error";

const messages: Partial<Record<Status, string>> = {
  invalid: "Enter a full email address, like name@example.com.",
  error: "Something went wrong. Please check your connection and try again.",
};

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const confirmation = useRef<HTMLDivElement>(null);

  // The button that had focus is gone by now, so move focus to the message.
  useEffect(() => {
    if (status === "success") confirmation.current?.focus({ preventScroll: true });
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form);
    const email = String(body.get("email")).trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("invalid");
      form.querySelector<HTMLInputElement>("#email")?.focus();
      return;
    }

    setStatus("loading");
    try {
      // "no-cors" hides the response, so this only catches requests that never
      // got through. An error inside the script itself still looks like success.
      await fetch(endpoint, { method: "POST", body, mode: "no-cors", signal: AbortSignal.timeout(30_000) });
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={confirmation}
        role="status"
        tabIndex={-1}
        className="mx-auto grid min-h-59 w-full max-w-lg content-center justify-items-center gap-4 rounded-3xl border bg-card p-6 text-center outline-none"
      >
        <span className="grid size-12 place-items-center rounded-full bg-primary/8 text-primary">
          <CheckIcon className="size-5" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <p className="max-w-xs text-lg text-balance">
          <span className="block font-medium">Thank you for connecting.</span>
          <span className="text-muted-foreground">You&apos;ll be informed with updates soon.</span>
        </p>
      </div>
    );
  }

  const isError = status === "invalid" || status === "error";

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto w-full max-w-lg text-left">
      <fieldset>
        <legend className="text-sm font-medium">I want to</legend>
        <div className="mt-2.5 grid grid-cols-[1fr_1fr_auto] gap-2">
          {types.map((type) => (
            <label
              key={type}
              className="grid h-12 cursor-pointer place-items-center rounded-2xl border bg-card px-2.5 text-center text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground has-checked:border-primary has-checked:bg-primary/5 has-checked:font-medium has-checked:text-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50 sm:px-6 sm:text-[0.9375rem]"
            >
              <input
                type="radio"
                name="type"
                value={type}
                defaultChecked={type === "Both"}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <Label htmlFor="email" className="mt-5">
        Email
      </Label>
      <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          aria-invalid={status === "invalid"}
          aria-describedby="waitlist-message"
          onChange={() => isError && setStatus("idle")}
          className="h-13 rounded-2xl bg-card px-4 md:text-base"
        />
        <Button type="submit" disabled={status === "loading"} className="h-13 cursor-pointer rounded-2xl px-7 text-base sm:min-w-38">
          {status === "loading" ? "Submitting..." : "Join waitlist"}
        </Button>
      </div>
      <p
        id="waitlist-message"
        role="status"
        className="mt-3 min-h-6 text-[0.9375rem] text-destructive"
      >
        {messages[status]}
      </p>
    </form>
  );
}
