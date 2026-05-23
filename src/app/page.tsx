export default function Home() {
  const backendUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm text-orange-300">
          AI-powered endurance coaching
        </p>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          PaceAI
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Connect your Strava history, analyse your training load, calculate
          ACWR, check weather conditions, and get personalised running advice.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={`${backendUrl}/auth/strava/login`}
            className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Connect Strava
          </a>

          <a
            href="/dashboard"
            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:bg-slate-900"
          >
            View Dashboard
          </a>
        </div>
      </section>
    </main>
  );
}