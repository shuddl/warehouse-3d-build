import { useEffect, useState, type FormEvent } from "react";

const STORAGE_KEY = "get-this-built-brief";

type Brief = {
  url: string;
  paste: string;
  done: string;
  industry: string;
  owner: string;
};

const EMPTY: Brief = { url: "", paste: "", done: "", industry: "", owner: "" };
const control = "w-full border border-line bg-ink px-3 text-base text-paper placeholder:text-sage";

function asBrief(value: unknown): Brief | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  const pick = (key: keyof Brief) => (typeof record[key] === "string" ? record[key] : "");
  const brief: Brief = {
    url: pick("url"),
    paste: pick("paste"),
    done: pick("done"),
    industry: pick("industry"),
    owner: pick("owner"),
  };
  if (!brief.url.trim() && !brief.paste.trim()) return null;
  return brief;
}

function packetText(brief: Brief): string {
  return [
    "Assessment request — Get this built",
    "Held on this device. Not transmitted.",
    "",
    brief.url.trim() ? `Posting: ${brief.url.trim()}` : "Posting: (pasted below)",
    brief.industry.trim() ? `Industry: ${brief.industry.trim()}` : "",
    brief.owner.trim() ? `Owner after day 60: ${brief.owner.trim()}` : "",
    brief.done.trim() ? `Done means: ${brief.done.trim()}` : "",
    "",
    "Brief:",
    brief.paste.trim() || "(see the posting link)",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

function safeParse(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

export function BriefForm() {
  const [brief, setBrief] = useState<Brief>(EMPTY);
  const [held, setHeld] = useState<Brief | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    const stored = asBrief(safeParse(localStorage.getItem(STORAGE_KEY)));
    if (!stored) return;
    setBrief(stored);
    setHeld(stored);
  }, []);

  function update(partial: Partial<Brief>) {
    setBrief((current) => ({ ...current, ...partial }));
    setError("");
  }

  function hold(event: FormEvent) {
    event.preventDefault();
    if (!brief.url.trim() && !brief.paste.trim()) {
      setError("Add the posting link or paste the brief. Without that, there is nothing to assess.");
      setHeld(null);
      return;
    }
    const next = {
      url: brief.url.trim(),
      paste: brief.paste.trim(),
      done: brief.done.trim(),
      industry: brief.industry.trim(),
      owner: brief.owner.trim(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setBrief(next);
    setHeld(next);
    setCopied("idle");
    setError("");
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="font-mono text-xs tracking-widest text-sage uppercase">Nothing is sent</p>
        <p className="mt-2 text-sm leading-normal text-paper">
          This page only holds the brief on this device. Copy it into your own reply if you want it read.
        </p>
        <p className="mt-3 text-sm leading-normal text-sage">
          Days 1–10, scope it from the posting. Days 11–45, build it with your people, including the break.
          Days 46–60, write the notes, train the owner, and leave. This does not fill the seat.
        </p>
      </div>
      <form data-testid="brief-form" className="flex flex-col gap-4" onSubmit={hold} noValidate>
        <div className="flex flex-col gap-2">
          <label htmlFor="posting-url" className="text-sm text-paper">
            Link to the posting
          </label>
          <input
            id="posting-url"
            name="url"
            type="url"
            inputMode="url"
            maxLength={500}
            placeholder="https://"
            value={brief.url}
            onChange={(event) => update({ url: event.target.value })}
            className={`${control} h-11`}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="posting-paste" className="text-sm text-paper">
            Or paste the posting or project brief
          </label>
          <textarea
            id="posting-paste"
            name="paste"
            maxLength={8000}
            rows={5}
            placeholder="The part that describes the work is enough."
            value={brief.paste}
            onChange={(event) => update({ paste: event.target.value })}
            className={`${control} min-h-24 py-3`}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="industry" className="text-sm text-paper">
            Industry in the posting
          </label>
          <input
            id="industry"
            name="industry"
            maxLength={120}
            value={brief.industry}
            onChange={(event) => update({ industry: event.target.value })}
            className={`${control} h-11`}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="owner" className="text-sm text-paper">
            Who should own it on day 60
          </label>
          <input
            id="owner"
            name="owner"
            maxLength={160}
            placeholder="A role on your team"
            value={brief.owner}
            onChange={(event) => update({ owner: event.target.value })}
            className={`${control} h-11`}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="done-means" className="text-sm text-paper">
            What “done” means to you
          </label>
          <textarea
            id="done-means"
            name="done"
            maxLength={500}
            rows={2}
            value={brief.done}
            onChange={(event) => update({ done: event.target.value })}
            className={`${control} min-h-16 py-3`}
          />
        </div>
        {error ? (
          <p role="alert" className="text-sm text-signal">
            {error}
          </p>
        ) : null}
        <button type="submit" className="inline-flex h-11 items-center justify-center bg-paper px-4 text-sm text-ink">
          Hold the brief
        </button>
      </form>
      {held ? (
        <div data-testid="brief-held" role="status" className="border border-line p-3">
          <p className="font-mono text-xs tracking-widest text-sage uppercase">Held on this device</p>
          <p className="mt-2 text-sm text-paper">Nothing was sent. Copy it into your reply.</p>
          <pre className="packet mt-3 whitespace-pre-wrap text-sm text-sage">{packetText(held)}</pre>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className="inline-flex h-11 items-center border border-line px-3 text-sm text-paper"
              onClick={() => {
                void copyText(packetText(held)).then((ok) => setCopied(ok ? "copied" : "failed"));
              }}
            >
              {copied === "copied" ? "Copied" : "Copy the request"}
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center px-3 text-sm text-sage"
              onClick={() => {
                localStorage.removeItem(STORAGE_KEY);
                setHeld(null);
                setCopied("idle");
              }}
            >
              Remove
            </button>
          </div>
          {copied === "failed" ? <p className="mt-2 text-sm text-signal">Select the note and copy it.</p> : null}
        </div>
      ) : null}
    </div>
  );
}
