import { useEffect, useRef, useState, type ComponentType } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Drawer } from "vaul";
import { Check, LocateFixed, Pause, Play, SkipBack, SkipForward, X } from "lucide-react";
import {
  DURATION,
  MACHINE_META,
  PLAYBACK,
  STEPS,
  derive,
  rackLabel,
  type Derived,
  type MachineId,
} from "@/lib/scenario";
import { BriefForm } from "@/components/pitch/landing";
import { useScenario } from "@/lib/scenario-store";

const RAIL: Record<MachineId, string> = {
  keel: "Keel",
  atlas: "Atlas",
  iris: "Iris",
  racks: "Racks",
  block: "Block",
};
const MACHINES = Object.keys(RAIL) as MachineId[];

type InspectProps = { kind: MachineId; rack: number | null };

function useClock(cue: number | null) {
  useEffect(() => {
    (window as Window & { __shuddlStore?: typeof useScenario }).__shuddlStore = useScenario;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mark = (reduced: boolean) => {
      document.documentElement.dataset.motion = reduced ? "reduce" : "full";
    };
    const reduced = media.matches;
    useScenario.setState({
      t: cue ?? 0,
      playing: false,
      follow: true,
      altitude: "floor",
      inspected: null,
      rack: null,
      lookAt: null,
      reducedMotion: reduced,
    });
    mark(reduced);
    if (!reduced && cue === null) useScenario.getState().play();
    const onPreference = () => {
      useScenario.getState().setReduced(media.matches);
      mark(media.matches);
    };
    media.addEventListener("change", onPreference);

    let frame = 0;
    let last = performance.now();
    let accumulator = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const state = useScenario.getState();
      mark(state.reducedMotion);
      if (state.playing) {
        if (state.reducedMotion) {
          accumulator += dt;
          if (accumulator >= 3.2) {
            accumulator = 0;
            const before = state.t;
            state.stepBy(1);
            const after = useScenario.getState();
            if (after.t === before) after.pause();
          }
        } else {
          const next = Math.min(DURATION, state.t + dt * PLAYBACK);
          state.setT(next);
          if (next >= DURATION) state.pause();
        }
      } else {
        accumulator = 0;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onKey = (event: KeyboardEvent) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      const field = target?.closest("input, textarea, select, button, a");
      if (event.code === "Escape") {
        useScenario.getState().setInspected(null);
        return;
      }
      if (field) return;
      if (event.code === "Space") {
        event.preventDefault();
        useScenario.getState().togglePlay();
      } else if (event.code === "ArrowRight") {
        event.preventDefault();
        useScenario.getState().pause();
        useScenario.getState().stepBy(1);
      } else if (event.code === "ArrowLeft") {
        event.preventDefault();
        useScenario.getState().pause();
        useScenario.getState().stepBy(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", onPreference);
      window.removeEventListener("keydown", onKey);
    };
  }, [cue]);
}

function receiptReady(d: Derived): boolean {
  return d.proof.every((item) => item.met);
}

function ProofList({ d }: { d: Derived }) {
  return (
    <ul className="mt-2 flex flex-col gap-3">
      {d.proof.map((item) => (
        <li key={item.id} className="flex gap-3">
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${item.met ? "bg-amber text-ink" : "border border-sage text-transparent"}`}
            aria-hidden
          >
            <Check className="h-3 w-3" />
          </span>
          <span className="min-w-0">
            <span className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-paper">{item.label}</span>
              <span className="font-mono text-xs text-sage tabular-nums">{item.progress}</span>
            </span>
            <span className="mt-0.5 block text-sm text-sage">{item.detail}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Receipt({ d }: { d: Derived }) {
  if (!receiptReady(d)) return null;
  return (
    <div data-testid="receipt" role="status" className="border border-amber p-3">
      <p className="font-mono text-xs tracking-widest text-amber uppercase">Simulated receipt</p>
      <p className="mt-1 text-lg text-paper">TR-8841-N4</p>
      <p className="text-sm text-sage">WO-8841 · 14 racks · Dock 4 to Bay B · Aisle 4</p>
      <p className="mt-2 text-sm text-paper">Sealed in the simulation, only because every check passed.</p>
    </div>
  );
}

function MachineBlock({ d }: { d: Derived }) {
  const inspected = useScenario((s) => s.inspected);
  const rack = useScenario((s) => s.rack);
  const follow = useScenario((s) => s.follow);
  const setInspected = useScenario((s) => s.setInspected);
  const setRack = useScenario((s) => s.setRack);
  const look = useScenario((s) => s.look);
  const setFollow = useScenario((s) => s.setFollow);
  if (!inspected) {
    return (
      <p className="text-sm text-sage">
        Tap a machine or a rack on the floor. Orbit it here. That does not move the warehouse camera or the
        clock.
      </p>
    );
  }
  const rackPick = inspected === "racks";
  const meta = rackPick && rack !== null
    ? {
        role: "42U server rack",
        name: rackLabel(rack),
        does: "One of fourteen racks on WO-8841. IRIS-4 reads identity, slot, and upright orientation.",
      }
    : MACHINE_META[inspected];
  const liveStatus =
    rackPick && rack !== null
      ? rackLine(rack, d)
      : d.machines[inspected].status;
  const spot =
    rackPick && rack !== null
      ? d.racks[rack]
      : d.machines[inspected];
  return (
    <div className="flex flex-col gap-3 border-t border-line pt-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs tracking-widest text-amber uppercase">{meta.role}</p>
          <h3 className="text-lg text-paper">{meta.name}</h3>
        </div>
        <button
          type="button"
          data-testid="close-inspect"
          className="flex h-11 w-11 items-center justify-center text-sage"
          onClick={() => setInspected(null)}
          aria-label="Close machine detail"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="text-sm text-paper">{meta.does}</p>
      <p className="text-sm text-sage">{liveStatus}</p>
      <p className="font-mono text-xs text-sage tabular-nums">
        Floor {spot.x.toFixed(1)}, {spot.z.toFixed(1)}
      </p>
      {rackPick ? (
        <div className="flex flex-wrap gap-2">
          {d.racks.map((item, index) => {
            const active = rack === index;
            return (
              <button
                key={rackLabel(index)}
                type="button"
                aria-pressed={active}
                aria-label={rackLabel(index)}
                className={`inline-flex h-11 min-w-11 items-center justify-center px-2 font-mono text-xs ${active ? "bg-paper text-ink" : "text-sage"}`}
                onClick={() => setRack(index)}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            );
          })}
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="inline-flex h-11 items-center gap-2 bg-paper px-3 text-sm text-ink"
          onClick={() => look(inspected)}
        >
          <LocateFixed className="h-4 w-4" />
          Look on the floor
        </button>
        {!follow ? (
          <button type="button" className="inline-flex h-11 items-center px-3 text-sm text-paper" onClick={() => setFollow(true)}>
            Follow the move
          </button>
        ) : null}
      </div>
    </div>
  );
}

function rackLine(index: number, d: Derived): string {
  const rack = d.racks[index];
  const name = rackLabel(index);
  if (rack.verified) return `${name} verified. Identity matches WO-8841, slot seated, upright.`;
  if (rack.tone === "placed") return `${name} seated in Bay B. Waiting on IRIS-4.`;
  if (rack.tone === "moving") return `${name} in the train behind KEEL-07.`;
  return `${name} standing on Receiving Dock 4.`;
}

function Story({ d, stage }: { d: Derived; stage: ComponentType<InspectProps> | null }) {
  const inspected = useScenario((s) => s.inspected);
  const rack = useScenario((s) => s.rack);
  const Stage = stage;
  const withdrawn = d.layers.some((layer) => layer.kind === "rejected");
  return (
    <div className="flex flex-col gap-4">
      {inspected && Stage ? (
        <div className="sticky top-0 z-10 -mx-4 bg-ink px-4">
          <Stage kind={inspected} rack={rack} />
        </div>
      ) : null}
      {inspected && !Stage ? <div className="h-56 bg-ink" /> : null}
      <div>
        <p className="font-mono text-xs tracking-widest text-sage uppercase">
          Step {d.step.kicker} / 09 · {d.clock}
        </p>
        <h2 className="mt-1 text-xl text-paper">{d.step.title}</h2>
      </div>
      <p className="text-sm leading-relaxed text-paper">{d.step.what}</p>
      <div>
        <h3 className="font-mono text-xs tracking-widest text-amber uppercase">Why the route is this</h3>
        <p className="mt-2 text-sm leading-relaxed text-sage">{d.step.why}</p>
        {withdrawn ? (
          <p data-testid="withdrawn" className="mt-2 text-sm text-signal">
            Aisle 3 is withdrawn. The cart occupies span B, north of the hold line. The dim trace is the path that
            was dropped. Scrub back and that trace leaves with the block.
          </p>
        ) : null}
      </div>
      <div>
        <h3 className="font-mono text-xs tracking-widest text-sage uppercase">What counts as proof</h3>
        <ProofList d={d} />
      </div>
      <Receipt d={d} />
      <MachineBlock d={d} />
    </div>
  );
}

function Notes() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="h-11 px-1 font-mono text-xs tracking-widest text-sage uppercase">
        Prototype notes
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/75" />
        <Dialog.Content className="panel fixed top-1/2 left-1/2 z-50 max-h-[min(40rem,calc(100dvh-2rem))] w-[min(36rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto p-5 text-paper">
          <Dialog.Title className="text-xl">What this simulation is</Dialog.Title>
          <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-sage">
            <p className="text-paper">
              This is one example of the method, not the firm and not a client. You can walk a workflow,
              inspect an interruption, and watch the outcome stay unavailable until the checks pass.
            </p>
            <p className="text-paper">
              This walkthrough is a scripted night shift, not a live facility and not a shipped control plane.
              The clock, the active step, every machine pose, and every status line are derived from one
              scenario time. They cannot contradict each other because nothing else is allowed to invent a
              position.
            </p>
            <p>
              Solid amber is simulated floor activity — where a machine has actually moved in this script.
              Dotted amber is a predicted path, not yet traveled. Signal color is a proposed change, still
              uncommitted. The dim tick is the prediction that was withdrawn after Aisle 3 reported blocked.
            </p>
            <p>
              KEEL-07 is the yard EV that moves the racks. ATLAS-2 is the dual-arm manipulator that places
              them. IRIS-4 is the inspection drone. The cart in Aisle 3 is why the route changes. Proof of
              completion is the six-line packet, and the receipt is drawn only when that packet is full.
            </p>
            <p className="text-paper">For a production spatial control plane, the scene would have to change in four ways:</p>
            <ol className="list-decimal pl-5">
              <li>Replace this authored floor and the scripted joints with the site’s survey and real machine kinematics.</li>
              <li>Replace the script with telemetry, and keep a single derived state so the picture and the labels still cannot disagree.</li>
              <li>Feed simulated history, predicted paths, and proposed changes from separate sources instead of one authored route.</li>
              <li>Keep reduced motion, and keep the inspection orbit from moving the floor camera or the clock.</li>
            </ol>
            <p>Playback runs at 48× scenario time unless reduced motion is on. Then the walkthrough steps, and the view snaps. The poses at each step still show who is carrying, placing, and verifying.</p>
          </div>
          <Dialog.Close className="mt-5 inline-flex h-11 items-center bg-paper px-4 text-sm text-ink">
            Close
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-sage">
      <li className="flex items-center gap-2">
        <span className="inline-block h-0.5 w-6 bg-amber" />
        Simulated
      </li>
      <li className="flex items-center gap-2">
        <span className="inline-block w-6 border-t-2 border-dashed border-amber" />
        Predicted
      </li>
      <li className="flex items-center gap-2">
        <span className="inline-block h-0.5 w-6 bg-signal" />
        Proposed
      </li>
      <li className="flex items-center gap-2">
        <span className="inline-block w-6 border-t-2 border-dotted border-sage" />
        Withdrawn
      </li>
    </ul>
  );
}

function MachineSwitch() {
  const inspected = useScenario((s) => s.inspected);
  const setInspected = useScenario((s) => s.setInspected);
  return (
    <div className="flex flex-wrap gap-1" role="toolbar" aria-label="Machines">
      {MACHINES.map((id) => {
        const active = inspected === id;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            aria-label={MACHINE_META[id].name}
            className={`inline-flex h-11 items-center px-3 font-mono text-xs tracking-wide uppercase ${active ? "bg-paper text-ink" : "text-sage"}`}
            onClick={() => setInspected(active ? null : id)}
          >
            {RAIL[id]}
          </button>
        );
      })}
    </div>
  );
}

export function Overlay({ cue = null }: { cue?: number | null }) {
  useClock(cue);
  const t = useScenario((s) => s.t);
  const playing = useScenario((s) => s.playing);
  const reduced = useScenario((s) => s.reducedMotion);
  const follow = useScenario((s) => s.follow);
  const inspected = useScenario((s) => s.inspected);
  const rack = useScenario((s) => s.rack);
  const togglePlay = useScenario((s) => s.togglePlay);
  const pause = useScenario((s) => s.pause);
  const setT = useScenario((s) => s.setT);
  const setReduced = useScenario((s) => s.setReduced);
  const setFollow = useScenario((s) => s.setFollow);
  const setAltitude = useScenario((s) => s.setAltitude);
  const altitude = useScenario((s) => s.altitude);
  const stepBy = useScenario((s) => s.stepBy);
  const [readOpen, setReadOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [Stage, setStage] = useState<ComponentType<InspectProps> | null>(null);
  const seen = useRef<string | null>(null);
  const d = derive(t);
  const proofMet = d.proof.filter((item) => item.met).length;
  const ready = receiptReady(d);
  const withdrawn = d.layers.some((layer) => layer.kind === "rejected");

  useEffect(() => {
    let live = true;
    import("@/components/plane/inspect-stage")
      .then((mod) => {
        if (live) setStage(() => mod.InspectStage);
      })
      .catch(() => {
        if (live) setStage(null);
      });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    const key = inspected ? `${inspected}:${rack ?? ""}` : null;
    if (key && key !== seen.current && window.matchMedia("(max-width: 767px)").matches) {
      setReadOpen(true);
      setBriefOpen(false);
    }
    seen.current = key;
  }, [inspected, rack]);

  return (
    <>
      <header className="pointer-events-none absolute inset-x-0 top-0 z-50 flex items-start justify-between gap-3 p-3 md:p-5">
        <div className="pointer-events-auto panel w-[min(26rem,calc(100%-4.5rem))] p-4 md:p-5">
          {briefOpen ? (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs tracking-widest text-sage uppercase">The brief</p>
                <button type="button" className="inline-flex h-11 items-center text-sm text-paper" onClick={() => setBriefOpen(false)}>
                  Back
                </button>
              </div>
              <div className="panel-scroll mt-3 max-h-[min(28rem,calc(100dvh-16rem))] overflow-y-auto pr-1">
                <BriefForm />
              </div>
            </>
          ) : (
            <>
              <p className="font-mono text-xs tracking-widest text-amber uppercase">Get this built · 60 days</p>
              <h1 className="mt-2 text-2xl leading-tight text-paper md:text-3xl">
                If what you need right now is someone to get this built.
              </h1>
              <ol className="mt-4 hidden flex-col gap-1.5 text-sm text-paper sm:flex">
                <li>
                  <span className="mr-2 font-mono text-xs text-sage">01</span>
                  Scope it from the posting.
                </li>
                <li>
                  <span className="mr-2 font-mono text-xs text-sage">02</span>
                  Build it with your team.
                </li>
                <li>
                  <span className="mr-2 font-mono text-xs text-sage">03</span>
                  Leave it owned. The seat stays yours.
                </li>
              </ol>
              <p className="mt-3 text-sm leading-normal text-sage sm:hidden">Scope it. Build it with your team. Leave it owned.</p>
              <p className="mt-3 text-sm leading-normal text-sage">
                The floor is a labeled example of that rule. The receipt waits until the proof is complete. Not a product. Not a client.
              </p>
              <button
                type="button"
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center bg-paper px-3 py-2 text-center text-sm text-ink sm:w-auto"
                onClick={() => {
                  setBriefOpen(true);
                  setReadOpen(false);
                }}
              >
                Share your job posting or project brief
              </button>
              <p className="mt-2 text-sm text-sage">The brief stays on this device. Nothing is sent.</p>
            </>
          )}
        </div>
        <p className="pointer-events-none pt-1 text-right font-mono text-xs tracking-widest text-sage uppercase">
          Simulation
          <span className="mt-1 block text-lg text-paper tabular-nums normal-case md:text-2xl">{d.clock}</span>
        </p>
      </header>

      <aside className={`absolute top-28 right-4 bottom-56 z-30 w-80 ${inspected && !briefOpen ? "hidden md:block" : "hidden"}`}>
        <div className="panel flex h-full min-h-0 flex-col">
          <div className="border-b border-line p-3">
            <MachineSwitch />
          </div>
          <div className="panel-scroll min-h-0 flex-1 overflow-y-auto p-4">
            <Story d={d} stage={Stage} />
            <div className="mt-4">
              <Legend />
            </div>
            <div className="mt-2">
              <Notes />
            </div>
          </div>
        </div>
      </aside>

      <div data-testid="timeline" className="timeline-bar pointer-events-none absolute inset-x-0 bottom-0 z-50 p-3 md:p-4">
        <div className="panel pointer-events-auto flex flex-col gap-2 p-3">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-xs text-sage">
                {d.step.kicker} / 09 · proof {proofMet}/6
                {ready ? " · receipt sealed" : " · receipt waiting"}
              </p>
              <p className="truncate text-sm text-paper">{d.step.title}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2 md:hidden">
              <Drawer.Root open={readOpen} onOpenChange={setReadOpen} shouldScaleBackground={false}>
                <Drawer.Trigger className="inline-flex h-11 items-center bg-paper px-3 text-sm text-ink">
                  Inspect
                </Drawer.Trigger>
                <Drawer.Portal>
                  <Drawer.Overlay className="fixed inset-0 z-40 bg-ink/70" />
                  <Drawer.Content className="panel fixed inset-x-0 bottom-48 z-40 max-h-96 rounded-t-2xl p-4">
                    <Drawer.Handle className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-line" />
                    <div className="panel-scroll max-h-80 overflow-y-auto pb-2">
                      <MachineSwitch />
                      <div className="mt-3">
                        <Story d={d} stage={Stage} />
                      </div>
                      <div className="mt-4">
                        <Legend />
                      </div>
                      <div className="mt-2">
                        <Notes />
                      </div>
                    </div>
                  </Drawer.Content>
                </Drawer.Portal>
              </Drawer.Root>
            </div>
          </div>

          {ready ? (
            <p role="status" className="text-sm text-paper">
              Receipt TR-8841-N4 is sealed. Scrub backward and it leaves with the checks.
            </p>
          ) : null}
          {withdrawn ? (
            <p className="truncate text-sm text-signal md:whitespace-normal">
              Aisle 3 withdrawn — cart in span B. Dim trace is the dropped path.
            </p>
          ) : null}

          <div className="hidden gap-2 overflow-x-auto md:flex">
            {STEPS.map((step, index) => {
              const active = index === d.stepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  aria-current={active ? "step" : undefined}
                  className={`inline-flex h-11 shrink-0 items-center px-3 font-mono text-xs tracking-wide uppercase ${active ? "bg-paper text-ink" : "text-sage"}`}
                  onClick={() => {
                    pause();
                    setT(step.start);
                  }}
                >
                  {step.kicker} {step.short}
                </button>
              );
            })}
          </div>

          <label className="sr-only" htmlFor="scenario-clock">
            Scenario time. {d.step.title}. {d.clock}.
          </label>
          <input
            id="scenario-clock"
            className="scrub"
            type="range"
            min={0}
            max={DURATION}
            step={reduced ? 1 : 0.2}
            value={reduced ? STEPS[d.stepIndex].start : t}
            aria-valuemin={0}
            aria-valuemax={DURATION}
            aria-valuenow={Math.round(t)}
            aria-valuetext={`${d.clock}, ${d.step.title}`}
            suppressHydrationWarning
            onPointerDown={() => pause()}
            onChange={(event) => {
              const next = Number(event.target.value);
              if (reduced) {
                let index = 0;
                for (let i = 0; i < STEPS.length; i++) if (next >= STEPS[i].start) index = i;
                setT(STEPS[index].start);
              } else {
                setT(next);
              }
            }}
          />

          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center bg-paper text-ink"
              onClick={() => togglePlay()}
              aria-label={playing ? "Pause simulation" : "Play simulation"}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-paper"
              onClick={() => {
                pause();
                stepBy(-1);
              }}
              aria-label="Previous step"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-paper"
              onClick={() => {
                pause();
                stepBy(1);
              }}
              aria-label="Next step"
            >
              <SkipForward className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="inline-flex h-11 shrink-0 items-center px-3 text-sm text-sage"
              onClick={() => {
                pause();
                setAltitude("floor");
                setT(2040);
              }}
            >
              Blockage
            </button>
            <button
              type="button"
              className="inline-flex h-11 shrink-0 items-center px-3 text-sm text-sage"
              onClick={() => {
                pause();
                setAltitude("floor");
                const post = STEPS.find((step) => step.id === "post");
                setT(post ? post.start + (post.end - post.start) * 0.55 : 3972);
              }}
            >
              Receipt
            </button>
            <button
              type="button"
              aria-pressed={altitude === "facility"}
              className={`inline-flex h-11 shrink-0 items-center px-3 text-sm ${altitude === "facility" ? "bg-paper text-ink" : "text-sage"}`}
              onClick={() => setAltitude("facility")}
            >
              Facility
            </button>
            <button
              type="button"
              aria-pressed={altitude === "floor"}
              className={`inline-flex h-11 shrink-0 items-center px-3 text-sm ${altitude === "floor" ? "bg-paper text-ink" : "text-sage"}`}
              onClick={() => setAltitude("floor")}
            >
              Floor
            </button>
            <button
              type="button"
              aria-pressed={follow}
              className={`inline-flex h-11 shrink-0 items-center px-3 text-sm ${follow ? "bg-paper text-ink" : "text-sage"}`}
              onClick={() => setFollow(!follow)}
            >
              Follow
            </button>
            <button
              type="button"
              aria-pressed={reduced}
              className={`inline-flex h-11 items-center px-3 text-sm ${reduced ? "bg-paper text-ink" : "text-sage"}`}
              onClick={() => setReduced(!reduced)}
            >
              Stepped
            </button>
            <p className="hidden min-w-0 flex-1 truncate text-sm text-sage md:block">{d.ev.status}</p>
          </div>
        </div>
      </div>
    </>
  );
}
