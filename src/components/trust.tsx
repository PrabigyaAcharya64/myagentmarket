import type { ReactNode } from "react";
import { BoxIcon, CheckIcon, EyeIcon, LifeBuoyIcon, StarIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

const checks = ["Does what the listing says", "Code reviewed", "Only contacts approved sites"];
const payment = ["You pay", "Held", "It works", "Developer paid"];

const points = [
  {
    icon: BoxIcon,
    title: "A space of your own",
    text: "Each agent you hire will run separately, so your data stays apart from other buyers'.",
  },
  {
    icon: EyeIcon,
    title: "Clear permissions",
    text: "You'll see what data and access an agent needs before you pay for it.",
  },
  {
    icon: StarIcon,
    title: "Reviews you can believe",
    text: "Only people who paid for an agent will be able to review it.",
  },
  {
    icon: LifeBuoyIcon,
    title: "Help if it breaks",
    text: "24/7 support, clear refund rules and a fair way to settle disputes.",
  },
];

function LargePoint({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <Card className="h-full justify-between gap-10 rounded-3xl border p-6 ring-0 sm:p-8">
      <div className="flex items-center pt-2 sm:min-h-40 sm:pt-0">{children}</div>
      <div>
        <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
        <p className="mt-2 max-w-md text-base text-muted-foreground">{text}</p>
      </div>
    </Card>
  );
}

export function Trust() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
      <div data-reveal="" className="sm:col-span-2">
        <LargePoint
          title="Every agent reviewed"
          text="We plan to check each agent, and each major update, before you can hire it."
        >
          <ul className="grid w-full gap-2">
            {checks.map((check) => (
              <li key={check} className="flex items-center gap-3 rounded-2xl border bg-background px-4 py-3 text-[0.9375rem]">
                <CheckIcon className="size-4 shrink-0 text-primary" strokeWidth={3} />
                {check}
              </li>
            ))}
          </ul>
        </LargePoint>
      </div>
      <div data-reveal="" className="sm:col-span-2">
        <LargePoint
          title="Payment held until it works"
          text="A payment provider will hold your money until you confirm the agent works, or a set period passes."
        >
          <ol className="grid w-full grid-cols-4">
            {payment.map((step, index) => (
              <li key={step} className="relative grid justify-items-center gap-3 text-center text-[0.8125rem] sm:text-[0.9375rem]">
                {index > 0 && (
                  <span aria-hidden="true" className="absolute top-5 right-[calc(50%+1.25rem)] h-px w-[calc(100%-2.5rem)] bg-border" />
                )}
                <span
                  aria-hidden="true"
                  className={
                    index === 1
                      ? "relative size-10 rounded-full border-[10px] border-primary bg-card"
                      : "relative size-10 rounded-full border bg-background"
                  }
                />
                <span className={index === 1 ? "font-medium text-primary" : "text-muted-foreground"}>{step}</span>
              </li>
            ))}
          </ol>
        </LargePoint>
      </div>
      {points.map((point) => (
        <div key={point.title} data-reveal="">
          <Card className="h-full gap-0 rounded-3xl border p-6 ring-0">
            <point.icon className="size-6 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="mt-8 text-lg font-bold tracking-tight lg:mt-12">{point.title}</h3>
            <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted-foreground">{point.text}</p>
          </Card>
        </div>
      ))}
    </div>
  );
}
