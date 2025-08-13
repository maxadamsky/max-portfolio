export default function Home() {
  return (
    <section className="py-16">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight mb-4">
          Composable data, AI, and observability — showcased.
        </h1>
        <p className="text-base text-black/70 dark:text-white/70 mb-6">
          The Data Playbook Portfolio demonstrates ingestion, pipelines, data quality, observability, and AI enablement
          using modern, reliable, mostly zero-cost tech. Built by Max Adamsky for recruiters, hiring managers, and
          engineers who care about clarity, reliability, and impact.
        </p>
        <div className="flex gap-4">
          <a href="/pipelines" className="underline">Start with ingestion →</a>
          <a href="/ai" className="underline">Ask the AI about my experience →</a>
        </div>
      </div>
    </section>
  );
}
