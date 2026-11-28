import { createFileRoute } from "@tanstack/react-router";
import { Stage } from "@/components/plane/stage";
import { STEPS } from "@/lib/scenario";

const MOMENTS = ["obstruct", "post"] as const;
type Moment = (typeof MOMENTS)[number];

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { at?: Moment } => {
    if (search.at === "obstruct" || search.at === "post") return { at: search.at };
    return {};
  },
  component: Home,
});

function cueTime(at: Moment): number {
  const step = STEPS.find((item) => item.id === at);
  if (!step) return 0;
  if (at === "post") return step.start + (step.end - step.start) * 0.55;
  return step.start;
}

function Home() {
  const { at } = Route.useSearch();
  return <Stage cue={at ? cueTime(at) : null} />;
}
