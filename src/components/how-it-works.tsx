import { Switcher } from "@/components/switcher";

const paths = [
  {
    id: "developers",
    label: "For developers",
    steps: [
      { title: "List your agent", text: "Add a demo, a description, your price and what it needs to run." },
      { title: "We review it", text: "We'll check that it works and is safe. If it isn't ready, we'll tell you why." },
      { title: "Get it set up", text: "Follow a simple checklist with your buyer, then test it together." },
      { title: "Get paid", text: "Once it works for your buyer, your payment will be released." },
    ],
  },
  {
    id: "buyers",
    label: "For buyers",
    steps: [
      { title: "Find an agent", text: "Browse by category or describe your problem. You'll see what each agent can and can't do." },
      { title: "See it work", text: "Watch the demo and ask the developer anything before you decide." },
      { title: "Pay with protection", text: "Your payment will be held until you confirm the agent works." },
      { title: "Test, then go live", text: "You'll get help with setup, and nothing goes live until you approve it." },
    ],
  },
];

export function HowItWorks() {
  return (
    <Switcher
      name="path"
      legend="Show the steps for"
      items={paths.map((path) => ({
        id: path.id,
        label: path.label,
        content: (
          <ol className="grid h-full gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {path.steps.map((step, index) => (
              <li key={step.title} className="flex gap-5 bg-card p-6 sm:flex-col sm:gap-12 sm:p-7 lg:gap-20">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/8 font-heading text-base font-bold text-primary"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        ),
      }))}
    />
  );
}
