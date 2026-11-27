import { ZONES, project } from "@/lib/facility";
import { palette } from "@/lib/palette";
import { derive, rackLabel, type PathKind } from "@/lib/scenario";
import { useScenario } from "@/lib/scenario-store";

const W = 1000;
const H = 640;

const STROKE: Record<PathKind, { color: string; dash?: string; width: number; opacity: number }> = {
  simulated: { color: palette.amber, width: 5, opacity: 0.95 },
  predicted: { color: palette.amber, width: 3, dash: "7 8", opacity: 0.9 },
  proposed: { color: palette.signal, width: 4, dash: "2 7", opacity: 0.95 },
  rejected: { color: palette.sage, width: 2, dash: "2 6", opacity: 0.45 },
};

export function Schematic2D({ notice }: { notice?: string }) {
  const t = useScenario((s) => s.t);
  const d = derive(t);

  return (
    <div className="absolute inset-0 bg-ink">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        role="img"
        aria-label="Schematic plan of facility N-4. The drawing uses the same scenario clock as the rest of the page."
      >
        <rect width={W} height={H} fill={palette.ink} />
        {ZONES.map((zone) => {
          const a = project({ x: zone.x, z: zone.z + zone.d }, W, H);
          const b = project({ x: zone.x + zone.w, z: zone.z }, W, H);
          const fill = zone.kind === "lane" ? palette.aisle : palette.floor;
          return (
            <g key={zone.id}>
              <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} fill={fill} stroke={palette.line} />
              <text
                x={a.x + 8}
                y={a.y + 16}
                fill={palette.sage}
                fontSize="13"
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
              >
                {zone.name}
              </text>
            </g>
          );
        })}
        {d.layers.map((layer, i) => {
          const style = STROKE[layer.kind];
          const pts = layer.points
            .map((p) => {
              const q = project(p, W, H);
              return `${q.x.toFixed(1)},${q.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <polyline
              key={`${layer.kind}-${i}`}
              points={pts}
              fill="none"
              stroke={style.color}
              strokeWidth={style.width}
              strokeDasharray={style.dash}
              strokeOpacity={style.opacity}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          );
        })}
        {d.racks.map((rack, i) => {
          const p = project(rack, W, H);
          const fill =
            rack.tone === "moving" ? palette.amber : rack.tone === "verified" ? palette.paper : rack.tone === "placed" ? palette.sage : palette.paper;
          return (
            <rect
              key={i}
              x={p.x - 5}
              y={p.y - 6}
              width="10"
              height="12"
              fill={fill}
              stroke={rack.tone === "verified" ? palette.amber : palette.ink}
              className="cursor-pointer"
              onClick={(event) => {
                event.stopPropagation();
                useScenario.getState().setRack(i);
              }}
            >
              <title>{rackLabel(i)}</title>
            </rect>
          );
        })}
        {(["keel", "atlas", "iris", "block"] as const).map((id) => {
          const m = d.machines[id];
          const p = project(m, W, H);
          const hot = id === "block" && d.block.hot;
          return (
            <g
              key={id}
              className="cursor-pointer"
              onClick={(event) => {
                event.stopPropagation();
                useScenario.getState().setInspected(id);
              }}
            >
              <circle cx={p.x} cy={p.y} r={id === "keel" ? 9 : 7} fill={hot ? palette.signal : palette.paper} />
              <circle cx={p.x} cy={p.y} r={id === "keel" ? 9 : 7} fill="none" stroke={palette.ink} strokeWidth="2" />
            </g>
          );
        })}
      </svg>
      {notice ? (
        <p className="pointer-events-none absolute bottom-28 left-3 right-3 font-mono text-xs text-sage md:bottom-36">
          {notice}
        </p>
      ) : null}
    </div>
  );
}
