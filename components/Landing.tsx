import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Footer from "./Footer";

const STEPS = [
  {
    n: "01",
    title: "Define the call",
    body: "Paste a URL, pick a method, and add headers and a body if you need them.",
  },
  {
    n: "02",
    title: "Pick when it runs",
    body: "Run it now, once at a set time, or on a cron schedule like 0 9 * * *.",
  },
  {
    n: "03",
    title: "We call it, reliably",
    body: "Pingr makes the request, retries with exponential backoff if it fails, and logs every attempt.",
  },
  {
    n: "04",
    title: "Check what happened",
    body: "See status codes, durations and response bodies in the dashboard. Get an email if a task ultimately fails.",
  },
];

const FEATURES = [
  { title: "One-time, delayed or cron", body: "Fire immediately, schedule for a specific moment, or repeat on any cron pattern." },
  { title: "Retries with backoff", body: "Failed calls are retried automatically with exponential backoff before a task is marked failed." },
  { title: "Full execution history", body: "Every attempt is recorded: status code, duration, response headers and body, or the error." },
  { title: "Failure alerts", body: "When a task fails for good, you get an email with a link straight to its history." },
  { title: "SSRF protection", body: "Targets resolving to localhost or private networks are blocked, and redirects are never followed." },
];

const USE_CASES = [
  "Delayed or scheduled webhook delivery",
  "Uptime and health-check pings",
  "Nightly syncs, reports and cleanup jobs",
  "Any other use case where you might need to hit a url",
];

function ExecutionMock() {
  const rows = [
    { code: "200", ok: true, name: "Nightly sync", meta: "POST · 412 ms · 2 min ago" },
    { code: "200", ok: true, name: "Health check", meta: "GET · 138 ms · 7 min ago" },
    { code: "503", ok: false, name: "Send reminder webhook", meta: "POST · 2.01 s · retrying" },
  ];

  return (
    <div className="border border-line bg-surface">
      <div className="px-4 py-3 border-b border-line flex items-center justify-between">
        <span className="font-mono text-xs text-muted">POST /tasks/create</span>
        <span className="font-mono text-xs text-muted">0 9 * * *</span>
      </div>
      {rows.map((r) => (
        <div key={r.name} className="px-4 py-3 border-b border-line last:border-b-0 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-sm truncate">{r.name}</div>
            <div className="text-xs text-muted font-mono truncate">{r.meta}</div>
          </div>
          <span className={`inline-flex items-center gap-1.5 font-mono text-xs ${r.ok ? "text-done" : "text-failed"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${r.ok ? "bg-done" : "bg-failed"}`} />
            {r.code}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-line">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-medium tracking-tight">Pingr</span>
          <div className="flex items-center gap-5">
            <ThemeToggle />
            <Link href="/login" className="focus-ring text-sm text-muted hover:text-ink transition-colors">
              Sign in
            </Link>
            <Link
              href="/signup"
              className="focus-ring bg-ink text-paper px-3.5 py-1.5 text-sm font-medium rounded-sm hover:bg-cobalt transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="font-mono text-xs text-muted mb-4">hosted webhook &amp; cron scheduler</p>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight leading-[1.05]">
              Call any URL, on a schedule, without running the infrastructure.
            </h1>
            <p className="mt-5 text-muted max-w-md">
              Give Pingr a URL and a time. It makes the request, retries when it fails, and keeps a log of every
              execution so you can see exactly what happened.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/signup"
                className="focus-ring bg-ink text-paper px-5 py-2.5 text-sm font-medium rounded-sm hover:bg-cobalt transition-colors"
              >
                Create an account
              </Link>
              <Link
                href="/login"
                className="focus-ring border border-line px-5 py-2.5 text-sm rounded-sm hover:border-ink transition-colors"
              >
                Try the demo
              </Link>
            </div>
          </div>
          <ExecutionMock />
        </section>

        {/* How it works */}

        {/* <section className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-xs text-muted mb-8">How it works</h2>
            <div className="grid gap-px bg-line border border-line sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div key={s.n} className="bg-paper px-5 py-6">
                  <div className="font-mono text-xs text-cobalt">{s.n}</div>
                  <h3 className="mt-3 text-base font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
         */}
        {/* Features */}
        
          {/* <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-xs text-muted mb-8">What you get</h2>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <div key={f.title}>
                  <h3 className="text-sm font-medium">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{f.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 px-6 py-5">
              <div className="text-xs text-muted mb-3">Use cases</div>
              <ul className="grid gap-2 sm:grid-cols-2 text-sm">
                {USE_CASES.map((u) => (
                  <li key={u} className="flex gap-2">
                    <span className="text-cobalt">→</span>
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section> */}

         {/* How it works + features + use cases: one continuous section, no dividers */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-20 space-y-24">
            {/* How it works: vertical flow */}
            <div className="grid gap-10 lg:grid-cols-3">
              <div>
                <h2 className="text-xs text-muted">How it works</h2>
                <p className="mt-3 text-xl font-medium tracking-tight max-w-xs">
                  From URL to reliable execution in four steps.
                </p>
              </div>

              <ol className="lg:col-span-2">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="relative flex gap-5 pb-10 last:pb-0">
                    {i < STEPS.length - 1 && (
                      <span className="absolute left-4 top-10 bottom-1 w-px bg-line" aria-hidden="true" />
                    )}
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper font-mono text-xs text-cobalt">
                      {i + 1}
                    </span>
                    <div className="pt-1">
                      <h3 className="text-base font-medium">{s.title}</h3>
                      <p className="mt-1.5 text-sm text-muted max-w-md">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          
            {/* Features */}
            <div className="border-t border-line pt-20">
              <h2 className="text-xs text-muted mb-8">What you get</h2>
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map((f) => (
                  <div key={f.title}>
                    <h3 className="text-sm font-medium">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Use cases: full width, same as everything above */}
            <div className="w-full border border-line">
              <div className="px-6 pt-2 text-xs text-muted">Good for</div>
              <ul className="grid gap-px bg-line mt-4 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
                {USE_CASES.map((u) => (
                  <li key={u} className="bg-paper px-6 py-5 text-sm flex gap-2">
                    <span className="text-cobalt">→</span>
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>


        {/* Why */}
        {/* <section className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-16 grid gap-8 lg:grid-cols-3">
            <h2 className="text-xs text-muted">Why I built it</h2>
            <div className="lg:col-span-2 space-y-4 text-sm leading-relaxed max-w-xl">
              <p>
                Scheduling an HTTP call sounds trivial until you need it to be dependable: the retries, the backoff,
                the “did it actually run?” question at 3am. Services like cron-job.org, EasyCron and Upstash QStash
                solve this, and I wanted to understand what it takes to build one properly.
              </p>
              <p className="text-muted">
                Pingr started as a BullMQ and Redis task queue and grew into a full hosted product with auth, per-user
                dashboards, execution logging, failure alerts and SSRF protection. It&apos;s open source, so you can
                read exactly how it works.
              </p>
            </div>
          </div>
        </section> */}

         {/* CTA */}
        <section className="">
          <div className="mx-auto max-w-5xl px-6 py-14 flex flex-col flex-wrap items-center text-center gap-6">
            <p className="text-xl font-medium tracking-tight">Schedule your first request in under a minute.</p>
            <Link
              href="/signup"
              className="focus-ring bg-ink text-paper px-5 py-2.5 text-sm font-medium rounded-sm hover:bg-cobalt transition-colors"
            >
              Get started
            </Link>
          </div>
        </section>
        
        {/* Why: stacked vertically */}
        {/* <section className="border-t border-line">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="text-xs text-muted">Why I built it</h2>
            <div className="mt-4 max-w-2xl space-y-4 text-sm leading-relaxed">
              <p>
                Scheduling an HTTP call sounds trivial until you need it to be dependable: the retries, the backoff,
                the “did it actually run?” question at 3am. Services like cron-job.org, EasyCron and Upstash QStash
                solve this, and I wanted to understand what it takes to build one properly.
              </p>
              <p className="text-muted">
                Pingr started as a BullMQ and Redis task queue and grew into a full hosted product with auth, per-user
                dashboards, execution logging, failure alerts and SSRF protection. It&apos;s open source, so you can
                read exactly how it works.
              </p>
            </div>
          </div>
        </section> */}
      </main>

      <Footer />

    </div>
  );
}