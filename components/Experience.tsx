const experience = [
  {
    role: "Data Science Intern",
    org: "Pinnacle Labs Pvt Ltd",
    period: "April 2026 · 1 month",
    points: [
      "Got a first hands-on look at how data science work runs inside a company, from data intake to analysis conventions.",
      "Applied Python and core data-analysis concepts to practical tasks, building on coursework with real workflow exposure.",
    ],
  },
];

const education = [
  { school: "GLA University, Mathura", detail: "B.Tech, Computer Science · CGPA 7.93", period: "2024 – 2028" },
  { school: "PM Shri Kendriya Vidyalaya Baad", detail: "Class XII, CBSE · 77.4%", period: "May 2024" },
  { school: "Kendriya Vidyalaya Baad", detail: "Class X, CBSE · 83.6%", period: "May 2022" },
];

export default function Experience() {
  return (
    <section id="experience" className="border-t panel-border bg-panel/60 py-20 dark:bg-panel-dark/40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 grid gap-4 md:grid-cols-[0.3fr_0.7fr]">
          <p className="eyebrow">03 — Experience</p>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Where the work has happened so far.</h2>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-teal dark:text-teal-light">
              Internship
            </h3>
            <div className="space-y-6">
              {experience.map((e) => (
                <div key={e.role} className="border-l-2 border-amber pl-5">
                  <p className="font-display text-lg font-semibold">{e.role}</p>
                  <p className="font-mono text-xs text-ink/50 dark:text-ink-dark/50">
                    {e.org} · {e.period}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-2 text-sm text-ink/70 dark:text-ink-dark/70">
                        <span className="mt-1 text-teal dark:text-teal-light">▸</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-teal dark:text-teal-light">
              Education
            </h3>
            <div className="space-y-6">
              {education.map((ed) => (
                <div key={ed.school} className="border-l-2 border-grid pl-5 dark:border-grid-dark">
                  <p className="font-display text-base font-semibold">{ed.school}</p>
                  <p className="text-sm text-ink/70 dark:text-ink-dark/70">{ed.detail}</p>
                  <p className="font-mono text-xs text-ink/50 dark:text-ink-dark/50">{ed.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
