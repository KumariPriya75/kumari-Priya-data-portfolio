const skillGroups = [
  { table: "programming", cols: ["Python", "SQL", "PostgreSQL", "JavaScript", "HTML", "CSS"] },
  { table: "libraries", cols: ["Pandas", "NumPy"] },
  { table: "data_analysis", cols: ["Data Cleaning & Preprocessing", "Exploratory Data Analysis (EDA)", "Structured Data Handling"] },
  { table: "visualization_bi", cols: ["Matplotlib", "Excel Dashboards & Charts"] },
  { table: "tools", cols: ["Jupyter Notebook", "VS Code", "Git / GitHub", "n8n"] },
  { table: "in_progress", cols: ["Machine Learning Foundations", "Predictive Modeling"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 grid gap-4 md:grid-cols-[0.3fr_0.7fr]">
          <p className="eyebrow">04 — Skills</p>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">The stack, laid out like a schema.</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.table} className="overflow-hidden rounded-md border panel-border bg-panel dark:bg-panel-dark">
              <div className="border-b panel-border bg-teal/5 px-4 py-2.5 dark:bg-teal-light/5">
                <span className="font-mono text-xs uppercase tracking-widest text-teal dark:text-teal-light">
                  {g.table}
                </span>
              </div>
              <ul>
                {g.cols.map((c, i) => (
                  <li
                    key={c}
                    className={`px-4 py-2.5 text-sm ${i % 2 === 0 ? "bg-transparent" : "bg-ink/[0.02] dark:bg-white/[0.02]"}`}
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t panel-border pt-8">
          <span className="font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
            certifications —
          </span>
          <span className="rounded-sm border panel-border px-3 py-1 text-sm">
            Frontend Development (HTML, CSS, JavaScript) — Great Learning Academy, 2024
          </span>
          <span className="rounded-sm border panel-border px-3 py-1 text-sm">
            Building Games using JavaScript — Great Learning Academy, 2024
          </span>
        </div>
      </div>
    </section>
  );
}
