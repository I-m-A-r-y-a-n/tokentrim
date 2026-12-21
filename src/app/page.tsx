export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-4 px-6 py-24">
      <p className="text-sm font-medium uppercase tracking-wide text-emerald-600">
        TokenTrim
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">
        See how much you overspend on LLM APIs.
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Describe your workload and get a source-backed estimate of what
        cheaper models, caching, batching and routing could save you.
      </p>
      <p className="text-sm text-zinc-500">Calculator coming soon.</p>
    </main>
  );
}
