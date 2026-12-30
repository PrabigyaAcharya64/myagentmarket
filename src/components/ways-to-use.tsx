import {
  BellIcon,
  BracesIcon,
  CalendarClockIcon,
  KeyRoundIcon,
  LinkIcon,
  type LucideIcon,
  MessageCircleIcon,
  PlugIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Switcher } from "@/components/switcher";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Feature = { icon: LucideIcon; title: string; text: string };

const withoutCode: Feature[] = [
  { icon: MessageCircleIcon, title: "Chat right here", text: "Open your agent on MyAgentMarket. Nothing to set up." },
  { icon: LinkIcon, title: "Connect it to your favourite AI", text: "Paste one private link into Claude, ChatGPT and more." },
  { icon: CalendarClockIcon, title: "Let it run on its own", text: "Start it by email, a team chat mention or a schedule." },
];

const withCode: Feature[] = [
  { icon: BracesIcon, title: "REST API", text: "Run a task, queue a long job or stream a chat." },
  { icon: PlugIcon, title: "MCP endpoint", text: "One link for Claude Code, Cursor, VS Code and more." },
  { icon: KeyRoundIcon, title: "Keys you control", text: "Limit what each key can do, and replace it any time." },
  { icon: BellIcon, title: "Webhooks, logs and versions", text: "Know when a job ends, trace each run and pin a version." },
];

const statuses = [
  { name: "Enquiry replier", status: "Ready", dot: "bg-primary" },
  { name: "Invoice sorter", status: "Setting up", dot: "border-2 border-primary" },
  { name: "Booking helper", status: "Needs attention", dot: "bg-foreground" },
];

function Way({
  title,
  text,
  features,
  children,
}: {
  title: string;
  text: string;
  features: Feature[];
  children: ReactNode;
}) {
  return (
    <Card className="grid h-full gap-6 rounded-3xl border p-5 ring-0 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-10">
      <div className="min-w-0">
        <div className="px-1 pt-1 sm:p-0">
          <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h3>
          <p className="mt-2 text-base text-muted-foreground sm:text-lg">{text}</p>
        </div>
        <div className="mt-6 sm:mt-8">{children}</div>
      </div>
      <ul className="divide-y px-1 sm:px-0">
        {features.map((feature) => (
          <li key={feature.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
            <feature.icon className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h4 className="text-base font-medium">{feature.title}</h4>
              <p className="mt-0.5 text-[0.9375rem] text-muted-foreground">{feature.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function WaysToUse() {
  return (
    <Switcher
      name="way"
      legend="Show how to use an agent"
      items={[
        {
          id: "without-code",
          label: "Without code",
          content: (
            <Way
              title="Use it where you already work"
              text="Pick a place, sign in to your apps and test it."
              features={withoutCode}
            >
              <div className="flex h-48 flex-col rounded-2xl border bg-background px-5 py-4">
                <p className="text-sm text-muted-foreground">My agents</p>
                <ul className="mt-1 flex flex-1 flex-col justify-around divide-y">
                  {statuses.map((agent) => (
                    <li key={agent.name} className="flex flex-1 items-center justify-between gap-4 text-[0.9375rem]">
                      <span className="font-medium">{agent.name}</span>
                      <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span aria-hidden="true" className={cn("size-2 rounded-full", agent.dot)} />
                        {agent.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Way>
          ),
        },
        {
          id: "with-code",
          label: "With code",
          content: (
            <Way
              title="Build it into your product"
              text="Plug it straight into your own apps, scripts and tools."
              features={withCode}
            >
              <div className="flex h-48 flex-col rounded-2xl bg-foreground px-5 py-4 text-background">
                <p className="text-sm text-background/70">Run an agent</p>
                <pre className="my-auto overflow-x-auto font-mono text-[0.8125rem] leading-relaxed">
                  <code>
                    <span className="font-bold">POST</span> /v1/agents/{"{id}"}/run{"\n"}
                    <span className="text-background/70">Authorization: Bearer YOUR_KEY</span>
                    {"\n\n"}
                    {'{ "input": "Sort my invoices" }'}
                  </code>
                </pre>
              </div>
            </Way>
          ),
        },
      ]}
    />
  );
}
