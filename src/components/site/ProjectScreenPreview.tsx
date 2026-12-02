import type { ProjectScreen } from "@/data/projects";

const toneStyles: Record<string, string> = {
  green: "bg-brand-lime/15 text-brand-lime",
  amber: "bg-brand-cyan/15 text-brand-cyan",
  blue: "bg-brand-blue/15 text-brand-cyan",
  grey: "bg-white/[0.06] text-white/50",
};

const statTone: Record<string, string> = {
  up: "text-brand-lime",
  down: "text-brand-magenta",
  neutral: "text-white",
};

export function ProjectScreenPreview({
  screen,
  index,
}: {
  screen: ProjectScreen;
  index: number;
}) {
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white">
      <div className="flex items-center gap-2 border-b border-brand-line bg-brand-cloud px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-brand-blue/60" />
        <span className="h-2 w-2 rounded-full bg-brand-cyan/60" />
        <span className="h-2 w-2 rounded-full bg-brand-lime/60" />
        <span className="ml-2 text-[11.5px] font-medium text-brand-slate">
          {screen.title}
        </span>
      </div>

      <div className="flex-1 bg-white p-5">
        {screen.stats?.length ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {screen.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-brand-line bg-brand-cloud/70 p-3"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-slate">
                  {stat.label}
                </p>
                <p
                  className={`mt-1 font-display text-[17px] font-bold ${
                    statTone[stat.tone ?? "neutral"]
                  }`}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {screen.rows?.length ? (
          <ul className="mt-4 space-y-2">
            {screen.rows.map((row) => (
              <li
                key={row.primary}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-line px-3.5 py-3"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-semibold text-ink">
                    {row.primary}
                  </span>
                  <span className="mt-0.5 block truncate text-[11.5px] text-brand-slate">
                    {row.secondary}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-md px-2 py-1 text-[10.5px] font-semibold ${
                    toneStyles[row.tone]
                  }`}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {screen.kind === "calendar" ? (
          <div className="mt-4 grid grid-cols-5 gap-1.5">
            {Array.from({ length: 20 }).map((_, i) => (
              <span
                key={i}
                className={`h-6 rounded-md ${
                  [2, 3, 7, 8, 9, 13, 14].includes(i)
                    ? "bg-brand-blue/70"
                    : "bg-brand-cloud"
                }`}
              />
            ))}
          </div>
        ) : null}

        {screen.kind === "checkout" ? (
          <div className="mt-4 space-y-2">
            {["Contact details", "Delivery address", "Payment method"].map(
              (label, i) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-xl border border-brand-line px-3.5 py-3"
                >
                  <span className="text-[12.5px] font-medium text-ink">{label}</span>
                  <span className="h-2 w-2 rounded-full bg-brand-lime/80" />
                </div>
              ),
            )}
          </div>
        ) : null}

        {screen.kind === "mobile" ? (
          <div className="mt-4 mx-auto w-[180px] rounded-[22px] border-[6px] border-ink/80 bg-white p-3">
            <div className="h-2 w-16 rounded-full bg-brand-cloud" />
            <div className="mt-3 space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-lg bg-brand-cloud p-2">
                  <div className="h-1.5 w-3/4 rounded-full bg-brand-blue/40" />
                  <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-brand-line" />
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <figcaption className="flex items-center justify-between gap-3 border-t border-brand-line bg-brand-cloud px-5 py-3.5">
        <span className="text-[12.5px] font-medium text-ink/75">{screen.caption}</span>
        <span className="shrink-0 text-[11px] text-brand-slate">
          Screen {String(index + 1).padStart(2, "0")}
        </span>
      </figcaption>
    </figure>
  );
}
