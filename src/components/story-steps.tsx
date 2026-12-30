import type { CSSProperties, ReactNode } from "react";
import {
  CheckIcon,
  FileCodeIcon,
  HandCoinsIcon,
  LockIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type Step = {
  title: string;
  text: string;
  scene: ReactNode;
};

const at = (ms: number) => ({ "--at": `${ms}ms` }) as CSSProperties;

function Tick({ ms }: { ms: number }) {
  return (
    <span aria-hidden="true" className="relative size-5 shrink-0 rounded-full border-2">
      <span
        style={at(ms)}
        className="demo-pop absolute -inset-0.5 grid place-items-center rounded-full bg-primary text-primary-foreground"
      >
        <CheckIcon className="size-3" strokeWidth={3.5} />
      </span>
    </span>
  );
}

function Checklist({ items, start, gap = 600 }: { items: string[]; start: number; gap?: number }) {
  return (
    <ul className="divide-y rounded-2xl border bg-card px-4 text-[0.9375rem]">
      {items.map((item, index) => (
        <li key={item} className="flex min-h-11 items-center gap-3 py-2 leading-snug">
          <Tick ms={start + index * gap} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Bubble({
  from,
  ms,
  mine = false,
  children,
}: {
  from: string;
  ms: number;
  mine?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      style={at(ms)}
      className={cn(
        "demo-in w-fit max-w-[88%] rounded-2xl px-4 py-2.5",
        mine ? "ml-auto rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md border bg-card"
      )}
    >
      <p className={cn("text-xs", !mine && "text-muted-foreground")}>{from}</p>
      <p className="mt-0.5 text-[0.9375rem] leading-snug">
        {children}
      </p>
    </div>
  );
}

function Result({ ms, children }: { ms: number; children: ReactNode }) {
  return (
    <p style={at(ms)} className="demo-in flex items-center gap-2 text-sm font-medium text-primary">
      <CheckIcon className="size-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      {children}
    </p>
  );
}

const matches = [
  { name: "Enquiry replier", works: "Email" },
  { name: "Inbox sorter", works: "Email" },
  { name: "Website helper", works: "Live chat" },
];

const payment = [
  { label: "You pay", icon: HandCoinsIcon, ms: 300 },
  { label: "Held safely", icon: LockIcon, ms: 1500 },
  { label: "Developer paid", icon: CheckIcon, ms: null },
];

// One made-up agent, followed from start to finish. Keep it free of ratings,
// prices, real names and user counts.
export const steps: Step[] = [
  {
    title: "A developer posts it",
    text: "They upload it once. We review it before anyone can hire it.",
    scene: (
      <>
        <div style={at(150)} className="demo-in flex items-center gap-3 rounded-2xl border bg-card px-4 py-3">
          <FileCodeIcon className="size-6 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-[0.9375rem] font-medium">Agent code</p>
            <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-muted">
              <span style={at(400)} className="demo-grow block h-full rounded-full bg-primary" />
            </span>
          </div>
        </div>
        <Checklist
          start={1300}
          items={["Does what the listing says", "Code reviewed", "Only contacts approved sites"]}
        />
        <Result ms={3200}>Listed, and the code stays private</Result>
      </>
    ),
  },
  {
    title: "You describe your problem",
    text: "Search in plain words and compare agents side by side.",
    scene: (
      <>
        <div className="flex h-12 items-center gap-3 rounded-2xl border bg-card px-4 text-[0.9375rem]">
          <SearchIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="demo-type whitespace-nowrap">Reply to customer enquiries</span>
        </div>
        <ul className="grid gap-2">
          {matches.map((match, index) => (
            <li
              key={match.name}
              style={at(1200 + index * 150)}
              className="demo-in relative flex min-h-12 items-center justify-between gap-3 rounded-xl border bg-card px-4 text-[0.9375rem]"
            >
              {index === 0 && (
                <span
                  aria-hidden="true"
                  style={at(2400)}
                  className="demo-fade absolute -inset-px rounded-xl border-2 border-primary bg-primary/5"
                />
              )}
              <span className="relative font-medium">{match.name}</span>
              <span className="relative text-sm text-muted-foreground">{match.works}</span>
            </li>
          ))}
        </ul>
        <p style={at(3000)} className="demo-in text-sm text-muted-foreground">
          Nothing fits? Post a request and get quotes.
        </p>
      </>
    ),
  },
  {
    title: "You try it first",
    text: "See what it can and can't do, then test it on sample messages.",
    scene: (
      <>
        <ul style={at(150)} className="demo-in grid grid-cols-2 gap-2 text-sm">
          <li className="flex items-start gap-2 rounded-xl border bg-card p-3 leading-snug">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.5} aria-hidden="true" />
            <span>
              <span className="block text-muted-foreground">Can</span>Answer questions
            </span>
          </li>
          <li className="flex items-start gap-2 rounded-xl border bg-card p-3 leading-snug">
            <XIcon className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
            <span>
              <span className="block text-muted-foreground">Can&apos;t</span>Give refunds
            </span>
          </li>
        </ul>
        <Bubble from="Sample customer" ms={800}>
          Do you deliver on Saturdays?
        </Bubble>
        <div className="grid *:[grid-area:1/1]">
          <span aria-hidden="true" className="demo-working ml-auto flex gap-1 self-center pr-2 text-primary">
            {[0, 1, 2].map((dot) => (
              <span key={dot} style={at(1500 + dot * 120)} className="demo-dot size-1.5 rounded-full bg-current" />
            ))}
          </span>
          <Bubble from="Enquiry replier" ms={2900} mine>
            Yes, we deliver from 9 to 1. Shall I book you a slot?
          </Bubble>
        </div>
      </>
    ),
  },
  {
    title: "You ask for changes",
    text: "Chat with the developer and get a written quote.",
    scene: (
      <>
        <Bubble from="You" ms={200} mine>
          Can it reply in Spanish too?
        </Bubble>
        <Bubble from="Developer" ms={1100}>
          Yes. Here&apos;s a quote.
        </Bubble>
        <div style={at(1900)} className="demo-in rounded-2xl border bg-card px-4 pt-1 pb-4 text-[0.9375rem]">
          <dl className="divide-y">
            {[
              ["Work", "Spanish replies"],
              ["Ready by", "Friday"],
            ].map(([term, detail]) => (
              <div key={term} className="flex justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="font-medium">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="relative mt-1 grid h-10 place-items-center rounded-full border text-sm font-medium">
            <span aria-hidden="true">Accept quote</span>
            <span
              style={at(3200)}
              className="demo-fade absolute -inset-px flex items-center justify-center gap-1.5 rounded-full bg-primary text-primary-foreground"
            >
              <CheckIcon className="size-4" strokeWidth={2.5} aria-hidden="true" />
              Accepted
            </span>
          </div>
        </div>
      </>
    ),
  },
  {
    title: "You pay with protection",
    text: "Your money is held until you confirm the agent works.",
    scene: (
      <>
        <ol className="grid grid-cols-3 rounded-2xl border bg-card px-2 py-5">
          {payment.map((stage, index) => (
            <li key={stage.label} className="relative grid justify-items-center gap-2.5 text-center text-sm">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-6 right-[calc(50%+1.5rem)] h-0.5 w-[calc(100%-3rem)] bg-border"
                >
                  {index === 1 && <span style={at(800)} className="demo-grow block h-full bg-primary" />}
                </span>
              )}
              <span className="relative grid size-12 place-items-center rounded-full border bg-background text-muted-foreground">
                <stage.icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                {stage.ms !== null && (
                  <span
                    aria-hidden="true"
                    style={at(stage.ms)}
                    className="demo-pop absolute -inset-px grid place-items-center rounded-full bg-primary text-primary-foreground"
                  >
                    <stage.icon className="size-5" strokeWidth={1.75} />
                  </span>
                )}
              </span>
              <span className={stage.ms === null ? "text-muted-foreground" : "font-medium"}>{stage.label}</span>
            </li>
          ))}
        </ol>
        <Checklist start={2300} gap={700} items={["Full cost shown up front", "Clear refund rules"]} />
      </>
    ),
  },
  {
    title: "Set it up with or without code",
    text: "Follow a short checklist or use our API. You test it before it goes live.",
    scene: (
      <>
        <p className="text-sm font-medium">Without code</p>
        <Checklist
          start={500}
          items={["Sign in to your email", "Add your business details", "Use it in Claude or ChatGPT"]}
        />
        <p style={at(2300)} className="demo-in mt-1 text-sm font-medium">
          With code
        </p>
        <div
          style={at(2500)}
          className="demo-in rounded-2xl bg-foreground px-4 py-3.5 font-mono text-[0.8125rem] leading-relaxed text-background"
        >
          POST /v1/agents/{"{id}"}/run
          <span className="block text-background/70">API, MCP and webhooks</span>
        </div>
      </>
    ),
  },
  {
    title: "We keep it running",
    text: "We host your agent and watch for problems. You can pause it any time.",
    scene: (
      <>
        <Bubble from="Customer" ms={200}>
          Do you deliver on Saturdays?
        </Bubble>
        <Bubble from="Your agent" ms={1000} mine>
          Yes, we deliver from 9 to 1.
        </Bubble>
        <Checklist
          start={1900}
          items={["Hosted by us", "Alerts before your spending limit", "Developer paid once it works"]}
        />
      </>
    ),
  },
  {
    title: "We're here to help, 24/7",
    text: "Message our team any time, day or night.",
    scene: (
      <>
        <Bubble from="You, 3:12 am" ms={200} mine>
          My agent stopped replying.
        </Bubble>
        <Bubble from="Our support team" ms={1100}>
          We&apos;re on it. We&apos;ll help you get it running again.
        </Bubble>
        <Checklist
          start={2100}
          items={["Help with setup and billing", "Problems tracked until fixed", "Fair refunds and disputes"]}
        />
      </>
    ),
  },
];
