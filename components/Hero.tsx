import QueryPanel from "@/components/QueryPanel";

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.1fr_0.9fr] md:pt-24">
      <div className="flex flex-col justify-center">
        <p className="eyebrow mb-5">Mathura, India — Open to data analyst / DS roles</p>
        <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
          I turn messy spreadsheets into decisions people actually trust.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75 dark:text-ink-dark/75">
          Data Analyst in training, currently a CS undergrad at GLA University. I clean the data
          nobody wants to touch, find the pattern hiding in it, and ship the dashboard, notebook,
          or workflow that makes it useful — in Python, SQL, Excel, or an automation pipeline.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#work" className="rounded-sm bg-teal px-6 py-3 font-mono text-xs uppercase tracking-widest text-white transition-transform hover:-translate-y-0.5 hover:bg-teal-dark">
            View projects →
          </a>
          <a href="/kumari-priya-resume.pdf" target="_blank" rel="noopener noreferrer" download="Kumari-Priya-Resume.pdf" className="rounded-sm border panel-border px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-teal hover:text-teal dark:hover:border-teal-light dark:hover:text-teal-light">
            Get resume
          </a>
        </div>
        <div className="mt-10 flex gap-8 font-mono text-xs text-ink/60 dark:text-ink-dark/60">
          <div>
            <div className="text-2xl font-semibold text-ink dark:text-ink-dark">500+</div>
            rows analyzed / sales project
          </div>
          <div>
            <div className="text-2xl font-semibold text-ink dark:text-ink-dark">3</div>
            shipped automation &amp; EDA projects
          </div>
          <div>
            <div className="text-2xl font-semibold text-ink dark:text-ink-dark">7.93</div>
            CGPA, B.Tech CSE
          </div>
        </div>
      </div>
      <QueryPanel />
    </section>
  );
}