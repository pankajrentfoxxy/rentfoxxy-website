import { verifiedStats } from "@/config/site";
import { Counter } from "./Counter";

/** Animated counters — renders nothing until verified stats are configured. */
export function StatsBand() {
  const stats = verifiedStats();
  if (stats.length === 0) return null;
  return (
    <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-8 text-center sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            <Counter value={s.value} suffix={s.suffix} />
          </dd>
          <dd className="mt-2 text-sm text-ink-400">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}
