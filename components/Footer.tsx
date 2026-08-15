export default function Footer() {
  return (
    <footer className="border-t panel-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 font-mono text-xs text-ink/50 dark:text-ink-dark/50 sm:flex-row">
        <span>© {new Date().getFullYear()} Kumari Priya. Built with Next.js &amp; Tailwind.</span>
        <span>Mathura, Uttar Pradesh, India</span>
      </div>
    </footer>
  );
}
