"use client";

import { useEffect, useState } from "react";

const QUERY = `SELECT skills, focus
FROM analysts
WHERE name = 'Kumari Priya';`;

const RESULT_ROWS = [
  { key: "role", value: "Data Analyst" },
  { key: "stack", value: "Python · SQL · Pandas · Excel" },
  { key: "currently", value: "ML foundations" },
  { key: "status", value: "available" },
];

export default function QueryPanel() {
  const [typed, setTyped] = useState("");
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    let i = 0;
    const type = setInterval(() => {
      i += 1;
      setTyped(QUERY.slice(0, i));
      if (i >= QUERY.length) {
        clearInterval(type);
        setTimeout(() => setShowResults(true), 350);
      }
    }, 28);
    return () => clearInterval(type);
  }, []);

  return (
    <div className="flex items-center">
      <div className="w-full overflow-hidden rounded-md border panel-border bg-panel shadow-[6px_6px_0_0_#1F6F6F] dark:bg-panel-dark dark:shadow-[6px_6px_0_0_#2E8B8B]">
        <div className="flex items-center gap-2 border-b panel-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-amber" />
          <span className="h-2.5 w-2.5 rounded-full bg-teal-light" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20 dark:bg-ink-dark/30" />
          <span className="ml-2 font-mono text-[11px] text-ink/50 dark:text-ink-dark/50">
            profile_query.sql
          </span>
        </div>
        <div className="p-5 font-mono text-[13px] leading-relaxed">
          <pre className="whitespace-pre-wrap text-teal dark:text-teal-light">
            {typed}
            <span className="animate-blink">▍</span>
          </pre>

          {showResults && (
            <div className="mt-5 animate-rise border-t panel-border pt-4">
              <p className="mb-3 text-ink/50 dark:text-ink-dark/50">-- 1 row returned</p>
              <div className="space-y-2">
                {RESULT_ROWS.map((row) => (
                  <div key={row.key} className="flex items-baseline justify-between gap-4">
                    <span className="text-ink/50 dark:text-ink-dark/50">{row.key}</span>
                    <span className="text-right text-ink dark:text-ink-dark">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
