import type { ReactNode } from "react";
import { AgentFace } from "@/components/agent-face";
import { Switcher } from "@/components/switcher";
import { Card } from "@/components/ui/card";

const outputs = ["Chat window", "AI app connector", "API"];
const job = ["Quote accepted", "Payment held", "Agent works", "You're paid"];

const topics: {
  id: string;
  label: string;
  title: string;
  text: string;
  points: { title: string; text: string }[];
  visual: ReactNode;
}[] = [
  {
    id: "launch",
    label: "Launch",
    title: "Upload once, use it anywhere",
    text: "Upload your code or connect a private GitHub repo. We'll host it and add the rest, with no extra code from you.",
    points: [
      { title: "Your code stays private", text: "Buyers will use your agent without seeing its source." },
      { title: "Safer updates", text: "Test in private, then roll back if something breaks." },
    ],
    visual: (
      <div className="grid grid-cols-[auto_minmax(1rem,1fr)_auto] items-center">
        <div className="grid justify-items-center gap-3 rounded-2xl border bg-card px-4 py-5 sm:px-6">
          <AgentFace className="w-12" />
          <span className="text-sm font-medium">Your agent</span>
        </div>
        <svg
          viewBox="0 0 100 168"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="h-42 w-full text-primary"
        >
          <path
            d="M0 84h100M0 84C60 84 40 24 100 24M0 84c60 0 40 60 100 60"
            stroke="currentColor"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ul className="grid gap-3">
          {outputs.map((output) => (
            <li key={output} className="flex h-12 items-center rounded-xl border bg-card px-4 text-sm font-medium">
              {output}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "support",
    label: "Support",
    title: "Fix problems without guessing",
    text: "Live logs will show you what failed. Your buyer just sees what to do next.",
    points: [
      { title: "Private data stays hidden", text: "Need a closer look? Ask your buyer for temporary access." },
      { title: "One clear dashboard", text: "See your sales, uptime, earnings and reviews together." },
    ],
    visual: (
      <dl className="grid gap-3">
        <div className="rounded-xl bg-foreground px-4 py-3.5 text-background">
          <dt className="text-sm text-background/70">You see</dt>
          <dd className="mt-1.5 font-mono text-[0.8125rem] leading-relaxed">
            401 Google sign-in expired
            <span className="block text-background/70">Customer data: hidden</span>
          </dd>
        </div>
        <div className="rounded-xl border bg-card px-4 py-3.5">
          <dt className="text-sm text-muted-foreground">Your buyer sees</dt>
          <dd className="mt-1.5 text-[0.9375rem] font-medium">
            Your Google connection expired. <span className="whitespace-nowrap text-primary">Reconnect it</span>
          </dd>
        </div>
      </dl>
    ),
  },
  {
    id: "earn",
    label: "Earn",
    title: "Find buyers and get paid",
    text: "Get enquiries from your listing, or answer requests from people who need an agent.",
    points: [
      { title: "Simple custom work", text: "Chat, send a quote and track progress together." },
      { title: "Billing and payouts", text: "Set your price. We'll handle invoices, limits and payouts." },
    ],
    visual: (
      <ol className="rounded-2xl border bg-card px-5 py-1">
        {job.map((step, index) => (
          <li key={step} className="flex h-12 items-center gap-3 text-[0.9375rem] font-medium not-last:border-b">
            <span
              aria-hidden="true"
              className={
                index === job.length - 1
                  ? "size-2.5 rounded-full bg-primary"
                  : "size-2.5 rounded-full border-2 border-primary"
              }
            />
            {step}
          </li>
        ))}
      </ol>
    ),
  },
];

export function DeveloperHelp() {
  return (
    <Switcher
      name="help"
      legend="Show how we help you"
      items={topics.map((topic) => ({
        id: topic.id,
        label: topic.label,
        content: (
          <Card className="grid h-full gap-6 rounded-3xl border p-5 ring-0 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-10">
            <div className="grid min-h-64 items-center rounded-2xl border bg-background p-4 sm:p-6 lg:h-full lg:min-h-80 lg:p-8">
              {topic.visual}
            </div>
            <div className="px-1 pb-1 sm:p-0">
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{topic.title}</h3>
              <p className="mt-2 text-base text-muted-foreground sm:text-lg">{topic.text}</p>
              <ul className="mt-6 divide-y border-t">
                {topic.points.map((point) => (
                  <li key={point.title} className="py-4 last:pb-0">
                    <h4 className="text-base font-medium">{point.title}</h4>
                    <p className="mt-0.5 text-[0.9375rem] text-muted-foreground">{point.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ),
      }))}
    />
  );
}
