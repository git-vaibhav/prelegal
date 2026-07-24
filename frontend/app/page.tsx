import Link from "next/link";
import { listTemplates } from "@/lib/template";

export default function Home() {
  const templates = listTemplates();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <section className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Draft common legal documents
        </h1>
        <p className="mt-4 text-black/60 dark:text-white/60">
          Pick a template, answer a short guided form, and prelegal assembles a
          ready-to-review draft — keeping the standard legal text fixed and
          filling in only the parts that change for you.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-black/50 dark:text-white/50">
          Templates
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <Link
              key={t.id}
              href={`/templates/${t.id}`}
              className="group flex flex-col rounded-lg border border-black/10 bg-white p-5 shadow-sm transition-colors hover:border-blue-500 dark:border-white/15 dark:bg-white/[0.03] dark:hover:border-blue-400"
            >
              <div className="flex items-center gap-2">
                <h3 className="font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {t.title}
                </h3>
                {t.jurisdiction && (
                  <span className="rounded bg-black/5 px-1.5 py-0.5 text-[11px] text-black/60 dark:bg-white/10 dark:text-white/60">
                    {t.jurisdiction}
                  </span>
                )}
              </div>
              {t.description && (
                <p className="mt-2 text-sm text-black/55 dark:text-white/55">
                  {t.description}
                </p>
              )}
              <span className="mt-4 text-sm font-medium text-blue-600 dark:text-blue-400">
                Start drafting →
              </span>
            </Link>
          ))}
          {templates.length === 0 && (
            <p className="text-sm text-black/55 dark:text-white/55">
              No templates found in the dataset.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
