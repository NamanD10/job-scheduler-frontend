const LINKS = {
  repo: "https://github.com/NamanD10/pingr-api", 
  github: "https://github.com/NamanD10",
  linkedin: "https://www.linkedin.com/in/naman-dub10", 
};

function GithubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

const linkClass =
  "focus-ring inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-5xl px-6 pt-20 pb-10">
            <h2 className="text-xs text-muted">Why I built it</h2>
            <div className="mt-4 max-w-2xl space-y-4 text-sm leading-relaxed">
              <p>
                Scheduling an HTTP call sounds trivial until you need it to be dependable: the retries, the backoff,
                the “did it actually run?” question at 3am. Services like cron-job.org, EasyCron and Upstash QStash
                solve this, and I wanted to understand what it takes to build one properly while also trying to add more
                visibility for the end user.
              </p>
              <p className="text-muted">
                Pingr started as Tasksmith, a BullMQ and Redis task queue and grew into a full hosted product with auth, per-user
                dashboards, execution logging, failure alerts and SSRF protection. It&apos;s open source, so you can
                read exactly how it works.
              </p>
            </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm font-medium">Pingr</div>
          <p className="mt-1 text-xs text-muted">
            Built by Naman Dubey · open source
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-6" aria-label="Footer">
          <a href={LINKS.repo} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GithubIcon /> Source code
          </a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GithubIcon /> GitHub
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <LinkedinIcon /> LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}