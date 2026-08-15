const links = [
  { label: "about", href: "#about" },
  { label: "work", href: "#work" },
  { label: "experience", href: "#experience" },
  { label: "skills", href: "#skills" },
  { label: "contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b panel-border bg-paper/80 dark:bg-paper-dark/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          priya<span className="text-amber">.</span>
          <span className="font-mono text-xs align-top text-teal dark:text-teal-light">query()</span>
        </a>
        <ul className="hidden gap-8 font-mono text-xs uppercase tracking-widest text-ink/70 dark:text-ink-dark/70 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-teal dark:hover:text-teal-light">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-sm border panel-border px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors hover:border-teal hover:text-teal dark:hover:border-teal-light dark:hover:text-teal-light"
        >
          Let&apos;s talk
        </a>
      </nav>
    </header>
  );
}
