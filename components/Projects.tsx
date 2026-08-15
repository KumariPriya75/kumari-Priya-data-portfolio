const projects = [
  {
    tag: "Featured · Agentic Automation",
    period: "Jun – Jul 2026",
    title: "AI Agent Automation with n8n",
    description:
      "Designed and shipped three separate n8n workflows that replace manual, repetitive messaging work with automated agents — a Telegram bot wired to the Google Gemini API with live Google Sheets logging, a WhatsApp automation for recurring communication, and a LinkedIn workflow built as part of an applied agentic-AI course.",
    highlights: [
      "Connected Gemini API responses directly to a Google Sheets log for traceable output",
      "Built for reliability first: retry-friendly nodes over clever-but-fragile ones",
    ],
    stack: ["n8n", "Google Gemini API", "Google Sheets", "Telegram API", "WhatsApp"],
    link: "https://github.com/KumariPriya75/n8n-ai-agent-automation",
  },
  {
    tag: "Featured · Exploratory Data Analysis",
    period: "Mar – Apr 2025",
    title: "Data Analysis & EDA Pipeline in Python",
    description:
      "Took a raw, inconsistent dataset from zero to analysis-ready: resolved missing values and formatting drift with Pandas, then ran structured EDA to surface the trends underneath — and turned those trends into Matplotlib visuals a non-technical reader could interpret in seconds.",
    highlights: [
      "Built a repeatable cleaning pass instead of one-off fixes, so new data could be dropped in",
      "Prioritized charts that answer a specific question over decorative visualization",
    ],
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
  },
  {
    tag: "Business Dashboarding",
    period: "Jan – Feb 2025",
    title: "Sales Performance Dashboard in Excel",
    description:
      "Analyzed 500+ sales records to separate the products actually driving revenue from the ones quietly underperforming, then built interactive Excel dashboards so decisions didn't require re-running the analysis every time.",
    highlights: [
      "Flagged top- and under-performing SKUs for faster inventory and pricing calls",
      "Designed for a non-analyst audience: one glance, one decision",
    ],
    stack: ["Excel", "PivotTables", "Dashboard Design", "Data Cleaning"],
  },
];

export default function Projects() {
  return (
    <section id="work" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 grid gap-4 md:grid-cols-[0.3fr_0.7fr]">
          <p className="eyebrow">02 — Featured work</p>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Three projects, three different data problems.
          </h2>
        </div>

        <div className="grid gap-6">
          {projects.map((p, idx) => (
            <article
              key={p.title}
              className="group grid gap-6 rounded-md border panel-border bg-panel p-7 transition-all hover:border-teal hover:shadow-[6px_6px_0_0_#1F6F6F] dark:bg-panel-dark dark:hover:border-teal-light dark:hover:shadow-[6px_6px_0_0_#2E8B8B] md:grid-cols-[0.24fr_0.76fr]"
            >
              <div className="flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-amber">
                    {p.tag}
                  </span>
                  <p className="mt-2 font-mono text-xs text-ink/50 dark:text-ink-dark/50">{p.period}</p>
                </div>
                <span className="mt-6 font-display text-4xl font-semibold text-ink/10 dark:text-ink-dark/10">
                  0{idx + 1}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-teal dark:group-hover:text-teal-light">
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/75 dark:text-ink-dark/75">{p.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm text-ink/70 dark:text-ink-dark/70">
                      <span className="mt-1 text-teal dark:text-teal-light">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-sm border panel-border px-2.5 py-1 font-mono text-[11px] text-ink/60 dark:text-ink-dark/60"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-teal transition-colors hover:text-teal-dark dark:text-teal-light"
                  >
                    View repository →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
