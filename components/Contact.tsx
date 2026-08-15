const links = [
  { label: "Email", value: "kumaripriya.dataanalyst@gmail.com", href: "mailto:kumaripriya.dataanalyst@gmail.com" },
  { label: "Phone", value: "+91 79068 53499", href: "tel:+917906853499" },
  { label: "LinkedIn", value: "linkedin.com/in/kumari-priya-8a4513354", href: "https://www.linkedin.com/in/kumari-priya-8a4513354/" },
  { label: "GitHub", value: "github.com/KumariPriya75", href: "https://github.com/KumariPriya75" },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t panel-border bg-panel/60 py-24 dark:bg-panel-dark/40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[0.55fr_0.45fr]">
          <div>
            <p className="eyebrow mb-4">05 — Contact</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Have a dataset that needs a story? Let&apos;s talk.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink/75 dark:text-ink-dark/75">
              Open to data analyst, junior data scientist, and analytics internship roles.
              Based in Mathura, comfortable working remote.
            </p>
          </div>
          <div className="grid gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-md border panel-border bg-panel px-5 py-4 transition-colors hover:border-teal dark:bg-panel-dark dark:hover:border-teal-light"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
                  {l.label}
                </span>
                <span className="text-sm">{l.value}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
