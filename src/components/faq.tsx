import { ChevronDownIcon } from "lucide-react";

const questions = [
  {
    question: "Have you launched?",
    answer:
      "Not yet. We're building MyAgentMarket now. This page describes what we plan to offer, and some details may change before we open.",
  },
  {
    question: "Who will be able to list an agent?",
    answer:
      "Any developer who has built one. You'll add a demo, a description, your price and what it needs to run. We'll review it before it goes on the marketplace.",
  },
  {
    question: "Do I need to code to use an agent?",
    answer:
      "No. You'll be able to chat with it on MyAgentMarket or connect it to an AI app you already use. You'll get help with setup and test it before it goes live. If you do code, you'll have an API too.",
  },
  {
    question: "How will payments work?",
    answer:
      "When you hire an agent, a payment provider will hold your payment until you confirm it works, or a set period passes. Then the payment is released to the developer. You'll see the full cost before you pay.",
  },
  {
    question: "Will buyers see my code?",
    answer:
      "No. Buyers will use your agent through a chat window, a private link or an API, and your source code stays with us in a private space. If you want to sell the full code, you'll be able to do that separately, on your own terms.",
  },
  {
    question: "What will happen to my data?",
    answer:
      "Each agent you hire will run in its own separate space. Developers will see usage and error information, but not your data or keys unless you give them temporary access. We also plan to let you download or delete your stored data.",
  },
  {
    question: "What if an agent stops working?",
    answer:
      "You'll be able to report it and get support 24/7. We're planning clear refund rules for failed setups and broken agents, plus a dispute process with deadlines for both sides.",
  },
];

/** Native <details> elements: the shared name keeps one answer open at a time. */
export function Faq() {
  return (
    <div className="border-t">
      {questions.map(({ question, answer }) => (
        <details key={question} name="faq" className="group border-b">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-lg py-5 font-heading text-lg font-medium transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
            {question}
            <ChevronDownIcon
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="max-w-xl pr-8 pb-6 text-muted-foreground">{answer}</p>
        </details>
      ))}
    </div>
  );
}
