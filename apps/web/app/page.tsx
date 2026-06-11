import { PRODUCT_NAME, PRODUCT_TAGLINE } from "@pulseops/shared";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-50">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
          No paid APIs required
        </p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-normal sm:text-6xl">
          {PRODUCT_NAME}
        </h1>
        <p className="mt-5 max-w-2xl text-xl leading-8 text-slate-300">
          {PRODUCT_TAGLINE}
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            "Monitor websites and APIs",
            "Run checks in a worker",
            "Publish public status pages"
          ].map((item) => (
            <div
              className="rounded border border-slate-800 bg-slate-900 p-5 text-sm text-slate-200"
              key={item}
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

