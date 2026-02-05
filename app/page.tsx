import Container from "@/components/container";
import { FeatureCard } from "@/components/feature-card";
import { features, siteConfig } from "@/lib/site";

export default function Home() {
  return (
    <main className="min-h-screen py-16 sm:py-24">
      <Container className="flex flex-col gap-16">
        <section className="flex flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            App Router starter
          </p>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              {siteConfig.name}
            </h1>
            <p className="max-w-2xl text-lg text-slate-600">
              {siteConfig.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700">
              Next.js 14
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700">
              TypeScript
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700">
              Tailwind CSS
            </span>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </section>
      </Container>
    </main>
  );
}
