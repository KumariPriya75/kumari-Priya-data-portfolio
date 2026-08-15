export default function About() {
  return (
    <section id="about" className="border-t panel-border bg-panel/60 py-20 dark:bg-panel-dark/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[0.3fr_0.7fr]">
        <p className="eyebrow">01 — About</p>
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Still early in the field, already comfortable with the messy part.
          </h2>
          <p className="mt-5 leading-relaxed text-ink/75 dark:text-ink-dark/75">
            I&apos;m a Computer Science undergraduate at GLA University, Mathura, building toward
            a career in data analysis and, eventually, applied machine learning. Most of what I
            know so far comes from taking real, unglamorous datasets — sales records, chat logs,
            spreadsheets with three different date formats — and forcing them into something a
            business person can act on. I&apos;m equally comfortable in a Jupyter notebook doing
            EDA, in Excel building a dashboard a manager will actually open, or in n8n wiring up
            an automation that removes a repetitive task entirely.
          </p>
          <p className="mt-4 leading-relaxed text-ink/75 dark:text-ink-dark/75">
            Right now I&apos;m deepening my foundations in machine learning and predictive
            modeling — the natural next step after cleaning and understanding data is predicting
            with it.
          </p>

          <dl className="mt-8 grid gap-6 border-t panel-border pt-6 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-xs uppercase tracking-widest text-teal dark:text-teal-light">
                Education
              </dt>
              <dd className="mt-1 text-sm">
                B.Tech, Computer Science — GLA University, Mathura
                <br />
                <span className="text-ink/60 dark:text-ink-dark/60">2024 – 2028 · CGPA 7.93</span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-widest text-teal dark:text-teal-light">
                Based in
              </dt>
              <dd className="mt-1 text-sm">
                Mathura, Uttar Pradesh, India
                <br />
                <span className="text-ink/60 dark:text-ink-dark/60">Open to remote &amp; relocation</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
