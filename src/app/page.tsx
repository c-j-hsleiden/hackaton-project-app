import Link from "next/link";

const highlights = [
  {
    label: "Medische info",
    title: "Behandelingen uitgelegd",
    description:
      "Behandelingen worden stap voor stap uitgelegd zodat het duidelijk is.",
    href: "/info",
  },
  {
    label: "Ontspan",
    title: "Mini-breaks voor een glimlach",
    description: "Mini-breaks met katten en quotes voor een genietmomentje.",
    href: "/ontspanning",
  },
  {
    label: "Mindfulness",
    title: "Kom tot rust waar je ook bent",
    description:
      "Selecteer een sessie en kom in vijf tot tien minuten tot rust.",
    href: "/mindfulness",
  },
];
const heroHighlight = highlights[0];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col gap-10 px-4 py-12 text-slate-50 sm:py-16">
      <section className="glass-panel relative overflow-hidden p-8">
        <div className="space-y-4">
          <h1 className="mt-3 text-3xl font-semibold text-blue-50">
            Hogeschool Leiden hackathon 2025
          </h1>
          <p className="max-w-2xl text-lg text-blue-100">
            Deze webapplicatie laat zien wat wij belangrijk vonden als
            hulpmiddel tijdens je zorgtraject. Het is gemaakt in nextjs met
            behulp van chatgpt codex (voor de styling natuurlijk)
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            <Link href="/info" className="pill-button px-6 py-2 text-sm">
              Ontdek informatie
            </Link>
            <Link
              href="/ontspanning"
              className="focus-outline rounded-full border border-pink-400/50 px-6 py-2 text-sm font-semibold text-pink-100 transition hover:bg-white/10"
            >
              Start ontspanning
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {highlights.map((highlight) => (
          <Link
            key={highlight.title}
            href={highlight.href}
            className="group rounded-2xl border border-pink-400/30 bg-blue-950/40 p-5 shadow-[0_20px_60px_rgba(5,11,35,0.35)] transition hover:-translate-y-1 hover:border-pink-300/60"
          >
            <p className="text-[11px] uppercase tracking-[0.35em] text-pink-200">
              {highlight.title}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-blue-50">
              {highlight.title}
            </h2>
            <p className="mt-2 text-sm text-blue-100">
              {highlight.description}
            </p>
            <span className="mt-6 inline-flex items-center text-xs font-semibold uppercase tracking-[0.3em] text-pink-100 transition group-hover:text-pink-300">
              Bekijk &rarr;
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
