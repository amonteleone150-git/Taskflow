import { features } from "@/lib/features";
import { cardSurface } from "@/components/ui/card";

export function Features() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <FeatureCard key={feature.title} feature={feature} />
      ))}
    </section>
  );
}

function FeatureCard({ feature }: { feature: typeof features[0] }) {
  return (
    <article
      className={`${cardSurface} group p-5 transition-shadow sm:p-6 sm:hover:shadow-medium`}
    >
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-accent sm:mb-4 sm:h-11 sm:w-11">
        {feature.icon}
      </div>
      <h3 className="mb-2 font-display text-base font-semibold tracking-[0.01em] text-foreground">
        {feature.title}
      </h3>
      <p className="text-sm leading-[1.6] text-muted">{feature.description}</p>
    </article>
  );
}