import { useEffect, useState } from "react";
import { Overlay } from "@/components/plane/overlay";
import { Schematic2D } from "@/components/plane/schematic-2d";

export function Stage({ cue }: { cue: number | null }) {
  const [CanvasView, setCanvas] = useState<
    null | typeof import("@/components/plane/canvas-view").CanvasView
  >(null);
  const [mode, setMode] = useState<"boot" | "webgl" | "flat">("boot");

  useEffect(() => {
    document.documentElement.classList.add("floor-lock");
    return () => document.documentElement.classList.remove("floor-lock");
  }, []);

  useEffect(() => {
    let live = true;
    import("@/components/plane/canvas-view")
      .then((mod) => {
        if (live) setCanvas(() => mod.CanvasView);
      })
      .catch(() => {
        if (live) setMode("flat");
      });
    return () => {
      live = false;
    };
  }, []);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-ink text-paper">
      {mode !== "webgl" ? (
        <Schematic2D
          notice={
            mode === "flat"
              ? "Flat plan. WebGL is unavailable, so this is the same scenario clock drawn as a schematic."
              : undefined
          }
        />
      ) : null}
      {CanvasView && mode !== "flat" ? (
        <CanvasView onReady={() => setMode("webgl")} onFail={() => setMode("flat")} />
      ) : null}
      <Overlay cue={cue} />
    </main>
  );
}
