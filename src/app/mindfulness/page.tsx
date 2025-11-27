const sections = [
  {
    title: "Mindfulness meditatie",
    description:
      "Kom helemaal tot rust met deze begeleide meditatie. Ideaal om stress los te laten.",
    duration: "10 min",
    link: "https://www.youtube.com/watch?v=ZToicYcHIOU",
    emphasis: "Aanwezig in het nu",
  },
  {
    title: "Meditatie die je overal kan doen",
    description:
      "In vijf minuten leer je hoe je, je dag kan resetten op een positieve manier.",
    duration: "5 min",
    link: "https://www.youtube.com/watch?v=inpok4MKVLM",
    emphasis: "Snelle reset",
  },
  {
    title: "Guided Meditation",
    description: "In tien minuten jezelf liefhebben en accepteren.",
    duration: "10 min",
    link: "https://www.youtube.com/watch?v=vj0JDwQLof4",
    emphasis: "Self love",
  },
];

export default function MindfulnessPagina() {
  return (
    <div className="glass-panel space-y-8 p-6 text-slate-50">
      <header className="space-y-3 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-pink-200">
          Mindful Breaks
        </p>
        <h1 className="text-3xl font-bold text-blue-50">
          Mindfulness bibliotheek
        </h1>
        <p className="text-blue-100">
          Kies een sessie die past bij je energie vandaag en gun jezelf vijf tot
          tien minuten om te vertragen en te ademen.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <article
            key={section.title}
            className="flex h-full flex-col justify-between rounded-2xl border border-pink-400/30 bg-blue-950/50 p-5 transition hover:-translate-y-1 hover:border-pink-300/60"
          >
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.4em] text-pink-200">
                {section.emphasis}
              </p>
              <h2 className="text-xl font-semibold text-blue-50">
                {section.title}
              </h2>
              <p className="text-sm text-blue-100">{section.description}</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-blue-200">
              <span>Duur • {section.duration}</span>
              <a
                href={section.link}
                target="_blank"
                rel="noreferrer"
                className="pill-button px-4 py-1.5 text-[11px]"
              >
                Start sessie
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
