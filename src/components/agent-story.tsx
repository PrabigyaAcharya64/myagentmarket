"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon, SquareIcon } from "lucide-react";
import { steps } from "@/components/story-steps";
import { cn } from "@/lib/utils";

/**
 * Follows one support agent from its listing to live help, one step at a time.
 * It waits until it is in view, plays once, then rests on the last scene until the visitor plays it again.
 * The old scene stays mounted while it lifts away and the new one rises in. The
 * timer is a CSS animation, so stopping the demo or scrolling it off screen
 * freezes everything in place.
 */
export function AgentStory() {
  const ref = useRef<HTMLDivElement>(null);
  // Counts up for good, so every scene gets its own key. Steps repeat.
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ended, setEnded] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const layers = turn === 0 ? [0] : [turn - 1, turn];

  function finishScene() {
    if (turn % steps.length === steps.length - 1) {
      setPlaying(false);
      setEnded(true);
    } else {
      setTurn(turn + 1);
    }
  }

  function togglePlay() {
    setPlaying(!playing);
    if (ended) {
      setEnded(false);
      setTurn(turn + 1);
    }
  }

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Demo: hiring a customer support agent"
      data-paused={!playing || !onScreen}
      className="demo relative rounded-[1.75rem] border bg-background p-5 pb-16 text-left shadow-[0_16px_32px_-24px_rgb(20_20_20/0.2)] sm:rounded-[2.25rem] sm:p-8 sm:pb-16 lg:p-12 lg:pb-14"
    >
      <span key={turn} aria-hidden="true" onAnimationEnd={finishScene} className="demo-timer absolute" />

      <div className="grid h-[29rem] *:[grid-area:1/1] max-[359px]:h-[31rem] lg:h-[23rem]">
        {layers.map((layer) => {
          const step = steps[layer % steps.length];
          return (
            <div
              key={layer}
              aria-hidden={layer !== turn}
              className={cn(
                "demo-scene flex min-w-0 flex-col lg:grid lg:grid-cols-2 lg:items-center lg:gap-16",
                layer !== turn && "demo-leave"
              )}
            >
              <div>
                <p className="font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl lg:text-5xl lg:leading-[1.05]">
                  {step.title}
                </p>
                <p className="mt-2 leading-snug text-muted-foreground sm:text-lg lg:mt-4 lg:max-w-md lg:text-xl">
                  {step.text}
                </p>
              </div>
              <div className="mx-auto grid w-full max-w-md flex-1 grid-cols-1 content-center gap-3 pt-3 lg:pt-0">
                {step.scene}
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Stop the demo" : ended ? "Play the demo again" : "Play the demo"}
        className="absolute right-3 bottom-3 grid size-11 cursor-pointer place-items-center rounded-full opacity-40 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:right-5 sm:bottom-4"
      >
        {playing ? (
          <SquareIcon className="size-4 fill-current" aria-hidden="true" />
        ) : (
          <PlayIcon className="size-4 fill-current" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
