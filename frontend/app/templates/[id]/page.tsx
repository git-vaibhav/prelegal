import Link from "next/link";
import { notFound } from "next/navigation";
import { DraftBuilder } from "@/components/DraftBuilder";
import { listTemplates, loadTemplate } from "@/lib/template";
import type { LoadedTemplate } from "@/lib/types";

// generateStaticParams returns every valid id, so unlisted ids can 404 at build
// time — this keeps the route fully static (no request-time fs access).
export const dynamicParams = false;

export function generateStaticParams() {
  return listTemplates().map((t) => ({ id: t.id }));
}

export default async function TemplatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let template: LoadedTemplate;
  try {
    template = loadTemplate(id);
  } catch {
    notFound();
  }

  const { manifest } = template;

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8">
        <Link
          href="/"
          className="text-sm text-black/50 hover:text-black dark:text-white/50 dark:hover:text-white"
        >
          ← All templates
        </Link>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">{manifest.title}</h1>
        {manifest.description && (
          <p className="mt-2 max-w-2xl text-black/60 dark:text-white/60">
            {manifest.description}
          </p>
        )}
        <p className="mt-3 text-xs text-black/45 dark:text-white/45">
          Source:{" "}
          <a
            href={manifest.source.url}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-black dark:hover:text-white"
          >
            {manifest.source.name}
          </a>{" "}
          · {manifest.license.id} · v{manifest.version}
        </p>
      </div>

      <DraftBuilder template={template} />
    </main>
  );
}
