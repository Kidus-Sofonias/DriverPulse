import { AnimatedCounter } from "../ui/AnimatedCounter";
import { SectionTitle } from "../ui/SectionTitle";

import { stats } from "../../data/siteContent";

export function MetricsSection() {
  const memoizedStats = stats;
  return (
    <section className="section-shell py-24 sm:py-28">
      <SectionTitle
        eyebrow="Project Metrics"
        title="Real traction from the pilot phase"
        copy="These numbers reflect actual activity from the early deployment — trips captured, drivers engaged, sensor data processed, and event types detected."
        align="center"
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {memoizedStats.map((stat) => (
          <AnimatedCounter
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            decimals={stat.decimals}
          />
        ))}
      </div>
    </section>
  );
}
