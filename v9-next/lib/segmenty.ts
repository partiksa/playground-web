/* Stránky pre segmenty /<lang>/ihriska/<slug>/ (kaviarne, obchodné centrá, hotely, škôlky, aquaparky).
   Texty sú poskladané z faktov, ktoré už sú na webe (Ihriská na mieru, časté otázky, realizácie). Nové tvrdenia (počty, ceny, lehoty)
   sem nepíš bez potvrdenia klientom. Realizácie a otázky sa vyberajú podľa slugu a poradia v content/faq-<lang>.json. */
import type { Lang } from "@/lib/i18n";

export type SegText = {
  nav: string;            // krátky názov (omrvinky, odkazy)
  title: string;          // <title>, do 60 znakov
  description: string;    // meta description, do 155 znakov
  eb: string;
  h1: string;             // {X} = písmeno v písme Slinkee (bez diakritiky)
  lead: string;
  intro: { h: string; p: [string, string] };
  points: { h: string; items: [string, string][] };
  service: string;        // názov služby pre štruktúrované dáta
};
export type Seg = { slug: string; rz: string[]; faq: number[]; text: Record<Lang, SegText> };

export const SEGMENTY: Seg[] = [
  {
    slug: "kaviarne",
    rz: ["samorin", "pezinok", "trnava"],
    faq: [2, 8, 4, 0],
    text: {
      sk: {
        nav: "Kaviarne a reštaurácie",
        title: "Detský kútik do kaviarne a reštaurácie | PLAYGROUND",
        description: "Detský kútik na mieru do kaviarne, cukrárne či reštaurácie. Návrh podľa priestoru, 3D vizualizácia, výroba, montáž a servis. Normy EN 1176.",
        eb: "Kaviarne a reštaurácie",
        h1: "Detský kútik do {K}aviarne",
        lead: "Deti sa hrajú, rodičia oddychujú. Detský kútik navrhneme na mieru vašej kaviarni, cukrárni alebo reštaurácii, vyrobíme ho a namontujeme.",
        intro: {
          h: "Dôvod prísť a {Z}ostať dlhšie",
          p: [
            "Pre rodiny s deťmi je detský kútik dôvod vybrať si práve vašu prevádzku a zostať v nej dlhšie. Rodičia si v pokoji vypijú kávu, deti majú bezpečné miesto na hru.",
            "Kútik navrhneme do priestoru, ktorý máte: do rohu, k oknu alebo do samostatnej miestnosti. Pred výrobou dostanete návrh a 3D vizualizáciu, ktorú upravujeme s vami, kým nesedia prvky, farby aj rozpočet.",
          ],
        },
        points: {
          h: "Na čo pri kútiku {M}yslíme",
          items: [
            ["Podľa vášho priestoru", "Zameriame plochu, výšku stropu, vstupy, okná a stĺpy. Minimálnu plochu nestanovujeme, ihrisko prispôsobíme priestoru."],
            ["Rodičia vidia na deti", "Pri návrhu riešime aj rozloženie ihriska a posedenia pre rodičov."],
            ["Bezpečnosť podľa noriem", "Ihriská spĺňajú normy EN 1176 a EN 1177. Konštrukciu obaľujeme penou a vinylom, priestor uzatvárame sieťami."],
            ["Servis aj po rokoch", "Robíme ročné kontroly a servis. Náhradné diely máme na vlastnom sklade."],
          ],
        },
        service: "Detský kútik na mieru do kaviarne a reštaurácie",
      },
      cz: {
        nav: "Kavárny a restaurace",
        title: "Dětský koutek do kavárny a restaurace | PLAYGROUND",
        description: "Dětský koutek na míru do kavárny, cukrárny nebo restaurace. Návrh podle prostoru, 3D vizualizace, výroba, montáž a servis. Normy EN 1176.",
        eb: "Kavárny a restaurace",
        h1: "Dětský koutek do {K}avárny",
        lead: "Děti si hrají, rodiče odpočívají. Dětský koutek navrhneme na míru vaší kavárně, cukrárně nebo restauraci, vyrobíme ho a namontujeme.",
        intro: {
          h: "Důvod přijít a {Z}ůstat déle",
          p: [
            "Pro rodiny s dětmi je dětský koutek důvod vybrat si právě váš podnik a zůstat v něm déle. Rodiče si v klidu vypijí kávu, děti mají bezpečné místo na hraní.",
            "Koutek navrhneme do prostoru, který máte: do rohu, k oknu nebo do samostatné místnosti. Před výrobou dostanete návrh a 3D vizualizaci, kterou upravujeme s vámi, dokud nesedí prvky, barvy i rozpočet.",
          ],
        },
        points: {
          h: "Na co u koutku {M}yslíme",
          items: [
            ["Podle vašeho prostoru", "Zaměříme plochu, výšku stropu, vstupy, okna a sloupy. Minimální plochu nestanovujeme, hřiště přizpůsobíme prostoru."],
            ["Rodiče vidí na děti", "Při návrhu řešíme i rozložení hřiště a posezení pro rodiče."],
            ["Bezpečnost podle norem", "Hřiště splňují normy EN 1176 a EN 1177. Konstrukci obalujeme pěnou a vinylem, prostor uzavíráme sítěmi."],
            ["Servis i po letech", "Děláme roční kontroly a servis. Náhradní díly máme na vlastním skladu."],
          ],
        },
        service: "Dětský koutek na míru do kavárny a restaurace",
      },
      en: {
        nav: "Cafés and restaurants",
        title: "Kids' corner for cafés and restaurants | PLAYGROUND",
        description: "Custom kids' corners for cafés, patisseries and restaurants. Designed for your space, 3D visualisation, manufacture, installation and service. EN 1176.",
        eb: "Cafés and restaurants",
        h1: "A kids' corner for your {C}afé",
        lead: "Children play, parents relax. We design a kids' corner to fit your café, patisserie or restaurant, then build and install it.",
        intro: {
          h: "A reason to come and {S}tay longer",
          p: [
            "For families with children, a kids' corner is a reason to choose your place and stay longer. Parents can enjoy their coffee while the children have a safe place to play.",
            "We design the corner for the space you have: a corner, by the window or a separate room. Before production you get a design and a 3D visualisation, which we adjust with you until the elements, colours and budget are right.",
          ],
        },
        points: {
          h: "What we {T}hink about",
          items: [
            ["Fits your space", "We measure the floor area, ceiling height, entrances, windows and columns. There is no minimum area; we adapt the playground to the space."],
            ["Parents can see their children", "The design also covers the layout of the play area and seating for parents."],
            ["Safety to standards", "Our playgrounds meet EN 1176 and EN 1177. The structure is padded with foam and vinyl and enclosed with nets."],
            ["Service for years to come", "We carry out annual inspections and service. Spare parts come from our own stock."],
          ],
        },
        service: "Custom kids' corner for cafés and restaurants",
      },
      de: {
        nav: "Cafés und Restaurants",
        title: "Kinderecke für Café und Restaurant | PLAYGROUND",
        description: "Kinderecken nach Maß für Cafés, Konditoreien und Restaurants. Planung nach Raum, 3D-Visualisierung, Fertigung, Montage und Service. EN 1176.",
        eb: "Cafés und Restaurants",
        h1: "Eine Kinderecke fürs {C}afé",
        lead: "Die Kinder spielen, die Eltern entspannen. Wir planen die Kinderecke passend zu Ihrem Café, Ihrer Konditorei oder Ihrem Restaurant, fertigen und montieren sie.",
        intro: {
          h: "Ein Grund zu kommen und zu {B}leiben",
          p: [
            "Für Familien mit Kindern ist eine Kinderecke ein Grund, genau Ihr Lokal zu wählen und länger zu bleiben. Die Eltern trinken in Ruhe ihren Kaffee, die Kinder haben einen sicheren Ort zum Spielen.",
            "Wir planen die Ecke für den Raum, den Sie haben: in einer Ecke, am Fenster oder in einem eigenen Raum. Vor der Fertigung erhalten Sie einen Entwurf und eine 3D-Visualisierung, die wir mit Ihnen anpassen, bis Elemente, Farben und Budget stimmen.",
          ],
        },
        points: {
          h: "Woran wir {D}enken",
          items: [
            ["Passend zum Raum", "Wir vermessen Fläche, Deckenhöhe, Eingänge, Fenster und Säulen. Eine Mindestfläche gibt es nicht, wir passen den Spielplatz dem Raum an."],
            ["Eltern sehen ihre Kinder", "Bei der Planung lösen wir auch die Anordnung von Spielbereich und Sitzplätzen für die Eltern."],
            ["Sicherheit nach Norm", "Unsere Spielplätze erfüllen EN 1176 und EN 1177. Die Konstruktion ist mit Schaum und Vinyl gepolstert und mit Netzen gesichert."],
            ["Service auch nach Jahren", "Wir führen jährliche Prüfungen und Service durch. Ersatzteile haben wir im eigenen Lager."],
          ],
        },
        service: "Kinderecke nach Maß für Cafés und Restaurants",
      },
    },
  },
  {
    slug: "obchodne-centra",
    rz: ["trnava", "karvina-tubing", "uhersky-brod"],
    faq: [2, 4, 6, 5],
    text: {
      sk: {
        nav: "Obchodné centrá a herne",
        title: "Ihrisko do obchodného centra a herne | PLAYGROUND",
        description: "Interiérové ihriská na mieru do obchodných centier, herní a rodinných centier. Viacposchodové konštrukcie, tubingové dráhy, revízie a servis.",
        eb: "Obchodné centrá a herne",
        h1: "Ihrisko do obchodného {C}entra",
        lead: "Zábava pre deti počas nákupov a herne, kam sa rodiny vracajú. Interiérové ihrisko navrhneme, vyrobíme a namontujeme na mieru priestoru.",
        intro: {
          h: "Viac poschodí, viac {Z}ábavy",
          p: [
            "V obchodných centrách a herniach sa oplatí využiť výšku priestoru. Navrhujeme viacposchodové panelové konštrukcie so sieťami, šmykľavkami a tunelmi, doplnené o tubingové dráhy a lezecké steny.",
            "Ak už ihrisko máte, nemusíte kupovať nové. Staré ihrisko vieme prerobiť, rozšíriť alebo presťahovať a použiť pri tom pôvodnú konštrukciu a nepoškodené diely.",
          ],
        },
        points: {
          h: "Čo do herne {D}odáme",
          items: [
            ["Herné prvky podľa veku", "Šmykľavky a tobogány, preliezačky, sieťové chodníky, trampolíny, tunely a prekážkové dráhy. Zóny pre rôzne vekové kategórie."],
            ["Tubingové dráhy a steny", "Tubingovú dráhu postavíme aj ako samostatne stojaci prvok. Lezecká stena je dobrý doplnok do herne."],
            ["Bezpečnosť podľa noriem", "Ihriská spĺňajú normy EN 1176 a EN 1177. Konštrukciu obaľujeme penou a vinylom, priestor uzatvárame sieťami."],
            ["Revízie a servis", "Ročné kontroly podľa EN 1176 a EN 1177, opravy a výmena opotrebovaných dielov. Trubky, spojky, siete a peny máme na sklade."],
          ],
        },
        service: "Interiérové ihrisko do obchodného centra a herne",
      },
      cz: {
        nav: "Obchodní centra a herny",
        title: "Hřiště do obchodního centra a herny | PLAYGROUND",
        description: "Interiérová hřiště na míru do obchodních center, heren a rodinných center. Víceposchoďové konstrukce, tubingové dráhy, revize a servis.",
        eb: "Obchodní centra a herny",
        h1: "Hřiště do obchodního {C}entra",
        lead: "Zábava pro děti během nákupů a herny, kam se rodiny vracejí. Interiérové hřiště navrhneme, vyrobíme a namontujeme na míru prostoru.",
        intro: {
          h: "Více pater, více {Z}ábavy",
          p: [
            "V obchodních centrech a hernách se vyplatí využít výšku prostoru. Navrhujeme víceposchoďové panelové konstrukce se sítěmi, skluzavkami a tunely, doplněné o tubingové dráhy a lezecké stěny.",
            "Pokud už hřiště máte, nemusíte kupovat nové. Staré hřiště umíme přestavět, rozšířit nebo přestěhovat a použít přitom původní konstrukci a nepoškozené díly.",
          ],
        },
        points: {
          h: "Co do herny {D}odáme",
          items: [
            ["Herní prvky podle věku", "Skluzavky a tobogány, prolézačky, síťové chodníky, trampolíny, tunely a překážkové dráhy. Zóny pro různé věkové kategorie."],
            ["Tubingové dráhy a stěny", "Tubingovou dráhu postavíme i jako samostatně stojící prvek. Lezecká stěna je dobrý doplněk do herny."],
            ["Bezpečnost podle norem", "Hřiště splňují normy EN 1176 a EN 1177. Konstrukci obalujeme pěnou a vinylem, prostor uzavíráme sítěmi."],
            ["Revize a servis", "Roční kontroly podle EN 1176 a EN 1177, opravy a výměna opotřebených dílů. Trubky, spojky, sítě a pěny máme na skladě."],
          ],
        },
        service: "Interiérové hřiště do obchodního centra a herny",
      },
      en: {
        nav: "Shopping centres and play centres",
        title: "Playgrounds for shopping and play centres | PLAYGROUND",
        description: "Custom indoor playgrounds for shopping centres, play centres and family centres. Multi-level structures, tubing slides, inspections and service.",
        eb: "Shopping centres and play centres",
        h1: "A playground for your shopping {C}entre",
        lead: "Fun for children while parents shop, and play centres families keep coming back to. We design, build and install indoor playgrounds to fit the space.",
        intro: {
          h: "More levels, more {F}un",
          p: [
            "In shopping centres and play centres it pays to use the height of the space. We design multi-level panel structures with nets, slides and tunnels, complemented by tubing slides and climbing walls.",
            "If you already have a playground, you don't need a new one. We can rebuild, extend or relocate an old playground, reusing the original structure and undamaged parts.",
          ],
        },
        points: {
          h: "What we {D}eliver",
          items: [
            ["Play elements by age", "Slides, climbing frames, net walkways, trampolines, tunnels and obstacle courses. Zones for different age groups."],
            ["Tubing slides and walls", "We can build a tubing slide as a free-standing element. A climbing wall is a good addition to a play centre."],
            ["Safety to standards", "Our playgrounds meet EN 1176 and EN 1177. The structure is padded with foam and vinyl and enclosed with nets."],
            ["Inspections and service", "Annual inspections to EN 1176 and EN 1177, repairs and replacement of worn parts. Tubes, connectors, nets and foam are in stock."],
          ],
        },
        service: "Indoor playground for shopping centres and play centres",
      },
      de: {
        nav: "Einkaufszentren und Spielhallen",
        title: "Spielplatz für Einkaufszentrum und Spielhalle | PLAYGROUND",
        description: "Indoor-Spielplätze nach Maß für Einkaufszentren, Spielhallen und Familienzentren. Mehrstöckige Konstruktionen, Tubing-Bahnen, Prüfung und Service.",
        eb: "Einkaufszentren und Spielhallen",
        h1: "Ein Spielplatz fürs Einkaufs{Z}entrum",
        lead: "Spaß für Kinder beim Einkaufen und Spielhallen, in die Familien gern zurückkommen. Wir planen, fertigen und montieren Indoor-Spielplätze passend zum Raum.",
        intro: {
          h: "Mehr Ebenen, mehr {S}paß",
          p: [
            "In Einkaufszentren und Spielhallen lohnt es sich, die Raumhöhe zu nutzen. Wir planen mehrstöckige Paneelkonstruktionen mit Netzen, Rutschen und Tunneln, ergänzt um Tubing-Bahnen und Kletterwände.",
            "Wenn Sie schon einen Spielplatz haben, brauchen Sie keinen neuen. Wir bauen alte Spielplätze um, erweitern sie oder ziehen sie um und nutzen dabei die ursprüngliche Konstruktion und unbeschädigte Teile.",
          ],
        },
        points: {
          h: "Was wir {L}iefern",
          items: [
            ["Spielelemente nach Alter", "Rutschen, Kletterelemente, Netzwege, Trampoline, Tunnel und Hindernisparcours. Zonen für verschiedene Altersgruppen."],
            ["Tubing-Bahnen und Wände", "Eine Tubing-Bahn bauen wir auch als freistehendes Element. Eine Kletterwand ergänzt jede Spielhalle gut."],
            ["Sicherheit nach Norm", "Unsere Spielplätze erfüllen EN 1176 und EN 1177. Die Konstruktion ist mit Schaum und Vinyl gepolstert und mit Netzen gesichert."],
            ["Prüfung und Service", "Jährliche Prüfungen nach EN 1176 und EN 1177, Reparaturen und Austausch verschlissener Teile. Rohre, Verbinder, Netze und Schaum sind auf Lager."],
          ],
        },
        service: "Indoor-Spielplatz für Einkaufszentren und Spielhallen",
      },
    },
  },
  {
    slug: "hotely",
    rz: ["samorin", "pezinok", "kraluv-dvur"],
    faq: [2, 8, 4, 0],
    text: {
      sk: {
        nav: "Hotely a penzióny",
        title: "Detský kútik do hotela a penziónu | PLAYGROUND",
        description: "Detský kútik a interiérové ihrisko na mieru do hotela či penziónu. Návrh podľa priestoru, 3D vizualizácia, výroba, montáž a servis. EN 1176.",
        eb: "Hotely a penzióny",
        h1: "Detský kútik do {H}otela",
        lead: "Rodinná atrakcia navyše, ktorá funguje za každého počasia. Detský kútik alebo celé ihrisko navrhneme na mieru vášmu hotelu či penziónu.",
        intro: {
          h: "Hotel, kam sa rodiny {R}adi vracajú",
          p: [
            "Rodiny s deťmi si ubytovanie vyberajú aj podľa toho, či sa deti majú kde hrať. Interiérové ihrisko je k dispozícii aj vtedy, keď vonku prší.",
            "Ihrisko navrhneme do priestoru, ktorý v hoteli máte, a vyhotovíme 3D vizualizáciu. Odovzdáme ho pripravené na okamžité používanie.",
          ],
        },
        points: {
          h: "Na čo pri hoteli {M}yslíme",
          items: [
            ["Podľa vášho priestoru", "Zameriame plochu, výšku stropu, vstupy, okná a stĺpy. Ihrisko prispôsobíme priestoru, nie naopak."],
            ["Dizajn k interiéru", "Farby a prvky upravujeme s vami podľa 3D vizualizácie, kým nesedia s interiérom aj rozpočtom."],
            ["Bezpečnosť podľa noriem", "Ihriská spĺňajú normy EN 1176 a EN 1177. Konštrukciu obaľujeme penou a vinylom, priestor uzatvárame sieťami."],
            ["Servis a revízie", "Robíme ročné kontroly a servis. Náhradné diely máme na vlastnom sklade."],
          ],
        },
        service: "Detský kútik a interiérové ihrisko do hotela a penziónu",
      },
      cz: {
        nav: "Hotely a penziony",
        title: "Dětský koutek do hotelu a penzionu | PLAYGROUND",
        description: "Dětský koutek a interiérové hřiště na míru do hotelu nebo penzionu. Návrh podle prostoru, 3D vizualizace, výroba, montáž a servis. EN 1176.",
        eb: "Hotely a penziony",
        h1: "Dětský koutek do {H}otelu",
        lead: "Rodinná atrakce navíc, která funguje za každého počasí. Dětský koutek nebo celé hřiště navrhneme na míru vašemu hotelu či penzionu.",
        intro: {
          h: "Hotel, kam se rodiny {R}ády vracejí",
          p: [
            "Rodiny s dětmi si ubytování vybírají i podle toho, zda si děti mají kde hrát. Interiérové hřiště je k dispozici i tehdy, když venku prší.",
            "Hřiště navrhneme do prostoru, který v hotelu máte, a připravíme 3D vizualizaci. Předáme ho připravené k okamžitému používání.",
          ],
        },
        points: {
          h: "Na co u hotelu {M}yslíme",
          items: [
            ["Podle vašeho prostoru", "Zaměříme plochu, výšku stropu, vstupy, okna a sloupy. Hřiště přizpůsobíme prostoru, ne naopak."],
            ["Design k interiéru", "Barvy a prvky upravujeme s vámi podle 3D vizualizace, dokud nesedí s interiérem i rozpočtem."],
            ["Bezpečnost podle norem", "Hřiště splňují normy EN 1176 a EN 1177. Konstrukci obalujeme pěnou a vinylem, prostor uzavíráme sítěmi."],
            ["Servis a revize", "Děláme roční kontroly a servis. Náhradní díly máme na vlastním skladu."],
          ],
        },
        service: "Dětský koutek a interiérové hřiště do hotelu a penzionu",
      },
      en: {
        nav: "Hotels and guesthouses",
        title: "Kids' corner for hotels and guesthouses | PLAYGROUND",
        description: "Custom kids' corners and indoor playgrounds for hotels and guesthouses. Designed for your space, 3D visualisation, installation and service. EN 1176.",
        eb: "Hotels and guesthouses",
        h1: "A kids' corner for your {H}otel",
        lead: "An extra family attraction that works in any weather. We design a kids' corner or a complete playground to fit your hotel or guesthouse.",
        intro: {
          h: "A hotel families {L}ove to return to",
          p: [
            "Families with children also choose where to stay by whether the children have somewhere to play. An indoor playground is available even when it rains.",
            "We design the playground for the space you have in the hotel and prepare a 3D visualisation. We hand it over ready for immediate use.",
          ],
        },
        points: {
          h: "What we {T}hink about",
          items: [
            ["Fits your space", "We measure the floor area, ceiling height, entrances, windows and columns. The playground adapts to the space, not the other way round."],
            ["Design to match the interior", "We adjust colours and elements with you using the 3D visualisation until they match the interior and the budget."],
            ["Safety to standards", "Our playgrounds meet EN 1176 and EN 1177. The structure is padded with foam and vinyl and enclosed with nets."],
            ["Service and inspections", "We carry out annual inspections and service. Spare parts come from our own stock."],
          ],
        },
        service: "Kids' corner and indoor playground for hotels and guesthouses",
      },
      de: {
        nav: "Hotels und Pensionen",
        title: "Kinderecke für Hotel und Pension | PLAYGROUND",
        description: "Kinderecken und Indoor-Spielplätze nach Maß für Hotels und Pensionen. Planung nach Raum, 3D-Visualisierung, Montage und Service. EN 1176.",
        eb: "Hotels und Pensionen",
        h1: "Eine Kinderecke fürs {H}otel",
        lead: "Eine zusätzliche Familienattraktion bei jedem Wetter. Wir planen eine Kinderecke oder einen ganzen Spielplatz passend zu Ihrem Hotel oder Ihrer Pension.",
        intro: {
          h: "Ein Hotel, in das Familien {G}ern zurückkehren",
          p: [
            "Familien mit Kindern wählen ihre Unterkunft auch danach, ob die Kinder irgendwo spielen können. Ein Indoor-Spielplatz steht auch bei Regen zur Verfügung.",
            "Wir planen den Spielplatz für den Raum, den Sie im Hotel haben, und erstellen eine 3D-Visualisierung. Wir übergeben ihn sofort betriebsbereit.",
          ],
        },
        points: {
          h: "Woran wir {D}enken",
          items: [
            ["Passend zum Raum", "Wir vermessen Fläche, Deckenhöhe, Eingänge, Fenster und Säulen. Der Spielplatz passt sich dem Raum an, nicht umgekehrt."],
            ["Design zum Interieur", "Farben und Elemente passen wir mit Ihnen anhand der 3D-Visualisierung an, bis sie zu Interieur und Budget passen."],
            ["Sicherheit nach Norm", "Unsere Spielplätze erfüllen EN 1176 und EN 1177. Die Konstruktion ist mit Schaum und Vinyl gepolstert und mit Netzen gesichert."],
            ["Service und Prüfung", "Wir führen jährliche Prüfungen und Service durch. Ersatzteile haben wir im eigenen Lager."],
          ],
        },
        service: "Kinderecke und Indoor-Spielplatz für Hotels und Pensionen",
      },
    },
  },
  {
    slug: "skolky",
    rz: ["hlohovec", "dunajska-luzna", "trnava"],
    faq: [4, 2, 6, 5],
    text: {
      sk: {
        nav: "Škôlky a školy",
        title: "Interiérové ihrisko do škôlky a školy | PLAYGROUND",
        description: "Interiérové ihriská na mieru do škôlok, škôl a vzdelávacích centier. Bezpečné prostredie na hru a rozvoj, normy EN 1176, revízie a servis.",
        eb: "Škôlky, školy a vzdelávacie centrá",
        h1: "Ihrisko do {S}kôlky",
        lead: "Bezpečné prostredie na hru a rozvoj. Interiérové ihrisko navrhneme na mieru škôlke, škole alebo vzdelávaciemu centru, aj do chodby či herne.",
        intro: {
          h: "Hra, ktorá {R}ozvíja",
          p: [
            "Herné prvky rozvíjajú motoriku, koordináciu, kreativitu a sociálne zručnosti detí. Ihrisko rozdelíme na zóny pre rôzne vekové kategórie.",
            "Nové ihrisko nie je vždy nutné. V Hlohovci sme trojposchodové ihrisko rozobrali a upravili na nové ihrisko s dvomi poschodiami na chodbe základnej školy.",
          ],
        },
        points: {
          h: "Na čo v škôlke {M}yslíme",
          items: [
            ["Bezpečnosť podľa noriem", "Ihriská spĺňajú normy EN 1176 a EN 1177. Konštrukciu obaľujeme penou a vinylom, priestor uzatvárame sieťami."],
            ["Zóny podľa veku", "Prvky vyberáme podľa veku detí a priestoru: preliezačky, šmykľavky, sieťové chodníky, tunely a balančné prvky."],
            ["Aj do existujúcich priestorov", "Zameriame plochu, výšku stropu, vstupy a okná a ihrisko prispôsobíme priestoru, ktorý máte."],
            ["Ročné revízie", "Ihriská kontrolujeme podľa EN 1176 a EN 1177, opravíme, čo treba, a vymeníme opotrebované diely."],
          ],
        },
        service: "Interiérové ihrisko do škôlky, školy a vzdelávacieho centra",
      },
      cz: {
        nav: "Školky a školy",
        title: "Interiérové hřiště do školky a školy | PLAYGROUND",
        description: "Interiérová hřiště na míru do školek, škol a vzdělávacích center. Bezpečné prostředí pro hru a rozvoj, normy EN 1176, revize a servis.",
        eb: "Školky, školy a vzdělávací centra",
        h1: "Hřiště do {S}kolky",
        lead: "Bezpečné prostředí pro hru a rozvoj. Interiérové hřiště navrhneme na míru školce, škole nebo vzdělávacímu centru, i do chodby či herny.",
        intro: {
          h: "Hra, která {R}ozvíjí",
          p: [
            "Herní prvky rozvíjejí motoriku, koordinaci, kreativitu a sociální dovednosti dětí. Hřiště rozdělíme na zóny pro různé věkové kategorie.",
            "Nové hřiště není vždy nutné. V Hlohovci jsme třípatrové hřiště rozebrali a upravili na nové hřiště se dvěma patry na chodbě základní školy.",
          ],
        },
        points: {
          h: "Na co ve školce {M}yslíme",
          items: [
            ["Bezpečnost podle norem", "Hřiště splňují normy EN 1176 a EN 1177. Konstrukci obalujeme pěnou a vinylem, prostor uzavíráme sítěmi."],
            ["Zóny podle věku", "Prvky vybíráme podle věku dětí a prostoru: prolézačky, skluzavky, síťové chodníky, tunely a balanční prvky."],
            ["I do stávajících prostor", "Zaměříme plochu, výšku stropu, vstupy a okna a hřiště přizpůsobíme prostoru, který máte."],
            ["Roční revize", "Hřiště kontrolujeme podle EN 1176 a EN 1177, opravíme, co je třeba, a vyměníme opotřebené díly."],
          ],
        },
        service: "Interiérové hřiště do školky, školy a vzdělávacího centra",
      },
      en: {
        nav: "Preschools and schools",
        title: "Indoor playgrounds for preschools and schools | PLAYGROUND",
        description: "Custom indoor playgrounds for preschools, schools and learning centres. A safe place to play and develop, EN 1176 standards, inspections and service.",
        eb: "Preschools, schools and learning centres",
        h1: "A playground for your {P}reschool",
        lead: "A safe place to play and develop. We design indoor playgrounds to fit preschools, schools and learning centres, including corridors and playrooms.",
        intro: {
          h: "Play that helps children {G}row",
          p: [
            "Play elements develop children's motor skills, coordination, creativity and social skills. We divide the playground into zones for different age groups.",
            "A new playground isn't always necessary. In Hlohovec we dismantled a three-level playground and turned it into a new two-level playground in a primary school corridor.",
          ],
        },
        points: {
          h: "What we {T}hink about",
          items: [
            ["Safety to standards", "Our playgrounds meet EN 1176 and EN 1177. The structure is padded with foam and vinyl and enclosed with nets."],
            ["Zones by age", "We choose elements by the children's age and the space: climbing frames, slides, net walkways, tunnels and balance elements."],
            ["Fits existing rooms", "We measure the floor area, ceiling height, entrances and windows and adapt the playground to the space you have."],
            ["Annual inspections", "We inspect playgrounds to EN 1176 and EN 1177, repair what's needed and replace worn parts."],
          ],
        },
        service: "Indoor playground for preschools, schools and learning centres",
      },
      de: {
        nav: "Kindergärten und Schulen",
        title: "Indoor-Spielplatz für Kindergarten und Schule | PLAYGROUND",
        description: "Indoor-Spielplätze nach Maß für Kindergärten, Schulen und Bildungszentren. Sicher spielen und lernen, Normen EN 1176, Prüfung und Service.",
        eb: "Kindergärten, Schulen und Bildungszentren",
        h1: "Ein Spielplatz für den {K}indergarten",
        lead: "Ein sicherer Ort zum Spielen und Lernen. Wir planen Indoor-Spielplätze passend zu Kindergärten, Schulen und Bildungszentren, auch für Flure und Spielräume.",
        intro: {
          h: "Spielen, das {F}ördert",
          p: [
            "Spielelemente fördern Motorik, Koordination, Kreativität und soziale Fähigkeiten der Kinder. Wir teilen den Spielplatz in Zonen für verschiedene Altersgruppen.",
            "Ein neuer Spielplatz ist nicht immer nötig. In Hlohovec haben wir einen dreistöckigen Spielplatz abgebaut und zu einem neuen zweistöckigen Spielplatz im Flur einer Grundschule umgebaut.",
          ],
        },
        points: {
          h: "Woran wir {D}enken",
          items: [
            ["Sicherheit nach Norm", "Unsere Spielplätze erfüllen EN 1176 und EN 1177. Die Konstruktion ist mit Schaum und Vinyl gepolstert und mit Netzen gesichert."],
            ["Zonen nach Alter", "Elemente wählen wir nach Alter der Kinder und Raum: Kletterelemente, Rutschen, Netzwege, Tunnel und Balanceelemente."],
            ["Auch für bestehende Räume", "Wir vermessen Fläche, Deckenhöhe, Eingänge und Fenster und passen den Spielplatz Ihrem Raum an."],
            ["Jährliche Prüfung", "Wir prüfen Spielplätze nach EN 1176 und EN 1177, reparieren, was nötig ist, und tauschen verschlissene Teile aus."],
          ],
        },
        service: "Indoor-Spielplatz für Kindergärten, Schulen und Bildungszentren",
      },
    },
  },
  {
    slug: "aquaparky",
    rz: ["oravice", "praha", "karvina-tubing"],
    faq: [4, 5, 2, 7],
    text: {
      sk: {
        nav: "Aquaparky a kúpaliská",
        title: "Detská zóna do aquaparku a kúpaliska | PLAYGROUND",
        description: "Kompletné detské zóny s interiérovým ihriskom do aquaparkov a kúpalísk. Návrh, montáž, revízie a servis podľa EN 1176. Realizácia Meander Oravice.",
        eb: "Aquaparky a kúpaliská",
        h1: "Detská zóna do {A}quaparku",
        lead: "Kompletné detské zóny s interiérovým ihriskom pre aquaparky a kúpaliská. Navrhneme, dodáme, namontujeme a postaráme sa o servis.",
        intro: {
          h: "Celá zóna od {J}edného dodávateľa",
          p: [
            "V aquaparku Meander Oravice sme namontovali kompletnú detskú zónu s panelovým interiérovým ihriskom. V areáli kúpaliska v Prahe sme postavili používané interiérové ihrisko.",
            "Zónu navrhneme podľa priestoru a návštevnosti, s prvkami pre rôzne vekové kategórie. Ihrisko vieme aj presťahovať alebo prerobiť, keď sa areál mení.",
          ],
        },
        points: {
          h: "Čo do aquaparku {D}odáme",
          items: [
            ["Kompletná detská zóna", "Panelové ihrisko so šmykľavkami, tunelmi a sieťami, doplnené podľa priestoru o tubingové dráhy a lezecké steny."],
            ["Bezpečnosť podľa noriem", "Ihriská spĺňajú normy EN 1176 a EN 1177. Konštrukciu obaľujeme penou a vinylom, priestor uzatvárame sieťami."],
            ["Revízie a servis", "Ročné kontroly podľa EN 1176 a EN 1177, opravy a výmena opotrebovaných dielov zo skladu."],
            ["Presťahovanie a prerábka", "Ihrisko rozoberieme, prevezieme a postavíme v novom priestore, prípadne ho upravíme na nový rozmer."],
          ],
        },
        service: "Detská zóna s interiérovým ihriskom do aquaparku a kúpaliska",
      },
      cz: {
        nav: "Aquaparky a koupaliště",
        title: "Dětská zóna do aquaparku a koupaliště | PLAYGROUND",
        description: "Kompletní dětské zóny s interiérovým hřištěm do aquaparků a koupališť. Návrh, montáž, revize a servis podle EN 1176. Realizace Meander Oravice.",
        eb: "Aquaparky a koupaliště",
        h1: "Dětská zóna do {A}quaparku",
        lead: "Kompletní dětské zóny s interiérovým hřištěm pro aquaparky a koupaliště. Navrhneme, dodáme, namontujeme a postaráme se o servis.",
        intro: {
          h: "Celá zóna od {J}ednoho dodavatele",
          p: [
            "V aquaparku Meander Oravice jsme namontovali kompletní dětskou zónu s panelovým interiérovým hřištěm. V areálu koupaliště v Praze jsme postavili používané interiérové hřiště.",
            "Zónu navrhneme podle prostoru a návštěvnosti, s prvky pro různé věkové kategorie. Hřiště umíme i přestěhovat nebo přestavět, když se areál mění.",
          ],
        },
        points: {
          h: "Co do aquaparku {D}odáme",
          items: [
            ["Kompletní dětská zóna", "Panelové hřiště se skluzavkami, tunely a sítěmi, doplněné podle prostoru o tubingové dráhy a lezecké stěny."],
            ["Bezpečnost podle norem", "Hřiště splňují normy EN 1176 a EN 1177. Konstrukci obalujeme pěnou a vinylem, prostor uzavíráme sítěmi."],
            ["Revize a servis", "Roční kontroly podle EN 1176 a EN 1177, opravy a výměna opotřebených dílů ze skladu."],
            ["Stěhování a přestavba", "Hřiště rozebereme, převezeme a postavíme v novém prostoru, případně ho upravíme na nový rozměr."],
          ],
        },
        service: "Dětská zóna s interiérovým hřištěm do aquaparku a koupaliště",
      },
      en: {
        nav: "Water parks and pools",
        title: "Kids' zones for water parks and pools | PLAYGROUND",
        description: "Complete kids' zones with an indoor playground for water parks and swimming pools. Design, installation, inspections and service to EN 1176.",
        eb: "Water parks and swimming pools",
        h1: "A kids' zone for your water {P}ark",
        lead: "Complete kids' zones with an indoor playground for water parks and swimming pools. We design, deliver, install and service them.",
        intro: {
          h: "A whole zone from {O}ne supplier",
          p: [
            "At the Meander water park in Oravice we installed a complete kids' zone with a panel indoor playground. At a swimming pool complex in Prague we installed a used indoor playground.",
            "We design the zone around the space and visitor numbers, with elements for different age groups. We can also relocate or rebuild the playground when the complex changes.",
          ],
        },
        points: {
          h: "What we {D}eliver",
          items: [
            ["Complete kids' zone", "A panel playground with slides, tunnels and nets, complemented by tubing slides and climbing walls where space allows."],
            ["Safety to standards", "Our playgrounds meet EN 1176 and EN 1177. The structure is padded with foam and vinyl and enclosed with nets."],
            ["Inspections and service", "Annual inspections to EN 1176 and EN 1177, repairs and replacement of worn parts from stock."],
            ["Relocation and rebuilds", "We dismantle, transport and rebuild the playground in a new space, adapting it to new dimensions if needed."],
          ],
        },
        service: "Kids' zone with an indoor playground for water parks and pools",
      },
      de: {
        nav: "Aquaparks und Bäder",
        title: "Kinderzone für Aquapark und Freibad | PLAYGROUND",
        description: "Komplette Kinderzonen mit Indoor-Spielplatz für Aquaparks und Bäder. Planung, Montage, Prüfung und Service nach EN 1176.",
        eb: "Aquaparks und Bäder",
        h1: "Eine Kinderzone für den {A}quapark",
        lead: "Komplette Kinderzonen mit Indoor-Spielplatz für Aquaparks und Bäder. Wir planen, liefern, montieren und warten sie.",
        intro: {
          h: "Die ganze Zone aus {E}iner Hand",
          p: [
            "Im Aquapark Meander in Oravice haben wir eine komplette Kinderzone mit einem Paneel-Indoor-Spielplatz montiert. Auf dem Gelände eines Freibads in Prag haben wir einen gebrauchten Indoor-Spielplatz aufgebaut.",
            "Wir planen die Zone nach Raum und Besucherzahl, mit Elementen für verschiedene Altersgruppen. Den Spielplatz können wir auch umziehen oder umbauen, wenn sich die Anlage ändert.",
          ],
        },
        points: {
          h: "Was wir {L}iefern",
          items: [
            ["Komplette Kinderzone", "Ein Paneel-Spielplatz mit Rutschen, Tunneln und Netzen, je nach Raum ergänzt um Tubing-Bahnen und Kletterwände."],
            ["Sicherheit nach Norm", "Unsere Spielplätze erfüllen EN 1176 und EN 1177. Die Konstruktion ist mit Schaum und Vinyl gepolstert und mit Netzen gesichert."],
            ["Prüfung und Service", "Jährliche Prüfungen nach EN 1176 und EN 1177, Reparaturen und Austausch verschlissener Teile aus dem Lager."],
            ["Umzug und Umbau", "Wir bauen den Spielplatz ab, transportieren ihn und bauen ihn im neuen Raum wieder auf, bei Bedarf in neuen Maßen."],
          ],
        },
        service: "Kinderzone mit Indoor-Spielplatz für Aquaparks und Bäder",
      },
    },
  },
];

export const segment = (slug: string) => SEGMENTY.find((s) => s.slug === slug);
