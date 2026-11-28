import { create } from "zustand";
import { DURATION, STEPS, stepIndexAt, type FocusId, type MachineId } from "@/lib/scenario";

type ScenarioStore = {
  t: number;
  playing: boolean;
  reducedMotion: boolean;
  inspected: MachineId | null;
  rack: number | null;
  follow: boolean;
  altitude: "floor" | "facility";
  lookAt: FocusId | null;
  lookN: number;
  setT: (t: number) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  setReduced: (value: boolean) => void;
  setInspected: (id: MachineId | null) => void;
  setRack: (index: number | null) => void;
  setFollow: (value: boolean) => void;
  setAltitude: (altitude: "floor" | "facility") => void;
  look: (id: FocusId) => void;
  stepBy: (dir: -1 | 1) => void;
};

export const useScenario = create<ScenarioStore>((set, get) => ({
  t: 0,
  playing: false,
  reducedMotion: false,
  inspected: null,
  rack: null,
  follow: true,
  altitude: "floor",
  lookAt: null,
  lookN: 0,
  setT: (t) => set({ t: Math.min(DURATION, Math.max(0, t)) }),
  play: () => {
    const { t } = get();
    if (t >= DURATION - 0.05) set({ t: 0, playing: true });
    else set({ playing: true });
  },
  pause: () => set({ playing: false }),
  togglePlay: () => {
    const { playing } = get();
    if (playing) set({ playing: false });
    else get().play();
  },
  setReduced: (value) =>
    set((s) => ({
      reducedMotion: value,
      playing: value ? false : s.playing,
      t: value ? STEPS[stepIndexAt(s.t)].start : s.t,
    })),
  setInspected: (inspected) =>
    set((s) => ({
      inspected,
      rack: inspected === "racks" ? s.rack : null,
    })),
  setRack: (rack) => set({ rack, inspected: rack === null ? null : "racks" }),
  setFollow: (follow) => set(follow ? { follow, lookAt: null } : { follow }),
  setAltitude: (altitude) => set({ altitude, follow: true, lookAt: null }),
  look: (id) => set((s) => ({ follow: false, lookAt: id, lookN: s.lookN + 1 })),
  stepBy: (dir) =>
    set((s) => {
      const i = stepIndexAt(s.t);
      const atStart = Math.abs(s.t - STEPS[i].start) < 0.5;
      let index = i;
      if (dir > 0) index = Math.min(STEPS.length - 1, i + 1);
      else if (!atStart) index = i;
      else index = Math.max(0, i - 1);
      return { t: STEPS[index].start };
    }),
}));
