export default function InfoPage() {
  return (
    <div className="glass-panel space-y-8 p-6 text-slate-50">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-pink-200">
          Medische info
        </p>
        <h1 className="text-3xl font-bold text-blue-50">
          Informatiepagina polikliniek Gynaecologie LUMC
        </h1>
        <p className="text-blue-100">
          Een overzicht van vragen over behandelingen en procedures bij de
          polikliniek Gynaecologie.
        </p>
      </header>

      <section className="space-y-4 rounded-2xl border border-pink-400/30 bg-blue-950/50 p-5">
        <h2 className="text-2xl font-semibold text-blue-50">
          Wat is hysteroscopie?
        </h2>
        <p className="text-sm text-blue-100">
          Een hysteroscopie is een kijkonderzoek waarbij een dunne camera via de
          vagina en baarmoederhals in de baarmoederholte wordt ingebracht. Het
          helpt bij het vinden van de oorzaak van klachten zoals abnormaal
          bloedverlies, onvruchtbaarheid en pijn.
        </p>
        <h3 className="text-lg font-semibold text-pink-200">
          Hoe gaat het in zijn werk?
        </h3>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-blue-100">
          <li>
            Voorbereiding: je mag meestal licht eten en krijgt uitleg over het
            verloop.
          </li>
          <li>
            Inbrengen hysteroscoop: een smalle camera met licht wordt
            voorzichtig ingebracht; de baarmoeder wordt met vloeistof gevuld
            voor beter zicht.
          </li>
          <li>
            Observatie en eventueel behandeling: arts bekijkt het
            baarmoederslijmvlies en verwijdert zo nodig poliepen of
            weefselstukjes voor onderzoek.
          </li>
          <li>
            Nazorg: lichte krampen of spotting zijn normaal; contacteer de arts
            bij koorts of hevig bloedverlies.
          </li>
        </ol>
        <p className="text-xs uppercase tracking-widest text-pink-100">
          Duur: 10–30 minuten • Poliklinisch • Snel herstel
        </p>
      </section>
    </div>
  );
}
