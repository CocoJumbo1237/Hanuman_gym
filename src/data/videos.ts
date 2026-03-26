export interface VideoSegment {
  time: string;
  title: string;
  content: string;
  type?: string;
}

export interface VideoCategories {
  training?: VideoSegment[];
  teorie?: VideoSegment[];
  tips?: VideoSegment[];
  wisdom?: VideoSegment[];
}

export interface Video {
  id: string;
  title: string;
  shortDescription: string;
  fullText: string;
  duration?: string;
  summary?: string;
  segments?: VideoSegment[];
  categories?: VideoCategories;
}

export const videos: Video[] = [
  { 
    id: "EpwxdjwPToM", 
    title: "1. lekce", 
    shortDescription: "První online trénink Hanuman Gym. Trénink zahrnuje rozcvičku, boxovací techniky...", 
    fullText: "",
    duration: "1:39:17",
    summary: "První online trénink Hanuman Gym. Trénink zahrnuje rozcvičku, boxovací techniky (direkty, háky, uppercuty), lokty, kopy (front kick), posilování (kliky, dřepy, sklapovačky, hyperextenze) a závěrečné protahování. Khru vede trénink s důrazem na správnou techniku a dýchání.",
    categories: {
      training: [
        { time: "7:06", title: "Rozcvička - skipping", content: "Začínáme skippingem na místě. Důraz na aktivní ruce, tempo na špičkách." },
        { time: "10:40", title: "Boxerské kombinace", content: "Lehký klus na místě, angličáky, změny směru, panáci." },
        { time: "13:02", title: "Kolenové výpady", content: "Pravé koleno dvakrát, levé koleno dvakrát." },
        { time: "13:38", title: "Kliky a kubánci", content: "Sit-ups 10x, poté kubánci - dvě ruce proti jedné noze." },
        { time: "16:52", title: "Boxerský běh", content: "Boxerský běh - 10 opakování, dvě série." },
        { time: "22:56", title: "Protahování - krk a ramena", content: "Otáčení hlavy, krouživé pohyby, horizontální rotace v hrudníku." },
        { time: "24:48", title: "Protahování - kotníky a nohy", content: "Protahování kotníků, roznožení, předklony, úklony." },
        { time: "26:59", title: "Protahování - ohnutím vpřed", content: "Předklon v sedu, protažení do kuličky." },
        { time: "32:15", title: "Přímé údery (direct)", content: "Přímé údery z přední a zadní ruky. 20 opakování každá ruka." },
        { time: "32:58", title: "Zvedáky a kombinace", content: "Uppercuty 20x. Kombinace: direct, direct, hák, přední, zadní." },
        { time: "34:05", title: "Údery s nádechem", content: "Kombinace: zadní direct, přední hák, chytnout hlavu, zadní koleno." },
        { time: "1:03:06", title: "Lokty - základní technika", content: "Lokty - kde máte dlaň, dopadá loket. 10 opakování." },
        { time: "1:07:53", title: "Lokty ze strany", content: "Lokty ze strany - jako obouručný zvedák. 10x každá strana." },
        { time: "1:08:34", title: "Lokty na hlavu", content: "Pohled mezi nohy, pouze jeden krok." },
        { time: "1:13:58", title: "Front kopy", content: "Zadní švihový kop 15x, přední nohou 15x." },
        { time: "1:15:20", title: "Posilování - lehy", content: "Sit-ups 20 opakování, 2 série." },
        { time: "1:15:45", title: "Posilování - skrčovačky", content: "Zvedání nohou v leže 10x." },
        { time: "1:16:15", title: "Posilování - kliky", content: "Kliky 20 opakování." },
        { time: "1:16:50", title: "Posilování - kubánci", content: "Kubánci v leže 20x." },
        { time: "1:17:20", title: "Posilování - hyperextenze", content: "Hyperextenze v leže na břiše 20x." },
        { time: "1:17:55", title: "Posilování - sedy lehy", content: "Sedy lehy s čísly 30x." },
        { time: "1:19:40", title: "Hyperextenze s výdechem", content: "Hyperextenze v podřepu 10x, zvedáme co nejvýš." },
        { time: "1:20:30", title: "Posilování - dřepy", content: "Klasické a široké dřepy 50x." },
        { time: "1:35:20", title: "Protahování závěrečné", content: "3x nádech a výdech. Brániční dýchání: břicho → hrudník → klíční kost." }
      ],
      teorie: [
        { time: "0:34", title: "Úvod a přivítání", content: "Khru se přivítá s účastníky a vysvětluje technické nastavení." },
        { time: "5:50", title: "Struktura tréninku", content: "Trénink bude rozdělen na úseky po 15-20 minutách. Začínáme rozcvičkou." },
        { time: "8:21", title: "Pravidlo očí", content: "Oko cíl - vždy sledujte cíl, jako byste byli na dráhách." },
        { time: "22:12", title: "Fáze protahování", content: "3 fáze: 1) Upozornit tělo 2) Protáhnout svaly 3) Dynamické šlachy." },
        { time: "27:38", title: "Protažení krční páteře", content: "Silou protahovat hlavu, jako by někdo chtěl vytrhnout bankovky." },
        { time: "29:51", title: "Základní postoje", content: "Postoj má být přirozený jako při chůzi. Zadní noha na špičce." },
        { time: "30:20", title: "Postoj - detaily", content: "Chodidla rovně dopředu. Ruce ve výšce očí, lokty chrání žebra." },
        { time: "31:12", title: "Držení rukou", content: "Čím výš máte ruce, tím máte odkrytější hlavu. Dole ohrožují kopy." },
        { time: "31:46", title: "Blokování", content: "Jsem připravený blokovat i kopat, aniž bych se musel předklonit." },
        { time: "1:04:34", title: "Loket ze spodu", content: "Loket se roluje z boku. Používá se do ucha a spánku." },
        { time: "1:11:16", title: "Front kick (přímý kop)", content: "Rozdíl: kop pro prostor vs kop jako úder. Když tlačí - odkopnout. Když uhýbá - rychle švihnout." },
        { time: "1:22:30", title: "Posilování krku", content: "Vleže na břiše i na zádech. Pomalu a silou, ne jen otáčet." },
        { time: "1:37:30", title: "Co dál", content: "Nabídka dalších tréninků - teorie, techniky, meditační seance." }
      ],
      tips: [
        { time: "12:13", title: "Ruce vysoko", content: "Nezapomeňte držet ruce vysoko, ne je stahovat dolů." },
        { time: "20:57", title: "Brániční dýchání", content: "Nádech až do břicha. Jazyk na patro při nádechu." },
        { time: "32:35", title: "Rotace při úderech", "content": "Nezapomínat na rotaci celého těla." },
        { time: "33:30", title: "Údery a prsty", "content": "Správné držení pěsti - dopadají klouby, ne zápěstí." },
        { time: "1:06:29", title: "Kontrola rukou palcem", content: "Palcem kontrolovat pozici rukou - receptory bolesti nejsou spolehlivé." },
        { time: "1:13:16", title: "Technika front kicku", content: "Úderová plocha je bříško nohy, ne pata." }
      ],
      wisdom: [
        { time: "5:08", title: "O kondici během krize", content: "Musíme být v kondici, fyzicky i psychicky. Držet spolu, tak bude všechno v pořádku." },
        { time: "21:32", title: "O dýchání", content: "Kdo kontroluje svůj dech, kontroluje svůj život." },
        { time: "1:36:18", title: "Závěrečná myšlenka", content: "Dobrý dovnitř, špatné ven." }
      ]
    }
  },
  {
    id: "tnhN0T9ct_k",
    title: "2. lekce",
    shortDescription: "Druhý online trénink Hanuman Gym. Trénink je zaměřen na plynulé uvolnění, boxerské stínování...",
    fullText: "",
    duration: "0:39:50",
    summary: "Druhý online trénink Hanuman Gym (původně 3. trénink). Trénink je zaměřen na plynulé uvolnění, boxerské stínování a dynamické protahování formou dlouhé rozcvičky. Khru zdůrazňuje uvolněnost těla a dýchání, přičemž na začátku děkuje všem, kteří klub podporují.",
    categories: {
      training: [
        { time: "6:47", title: "Stínování - základní údery", content: "Volné stínování pro zahřátí: přední direkt, přední hák, zadní direkt, zvedáky. Jen hra s rukama pro uvolnění a rozložení úderů." },
        { time: "8:26", title: "Skipping a boxerský běh", content: "Různá tempa poskoků a skippingu se změnami agresivity pro uvolnění horní části těla a aktivaci rychlého pohybu na špičkách." },
        { time: "12:54", title: "Prodejchání a zklidnění", content: "Snížení tempa, zaměření na hluboký nádech, zadržení dechu a pomalé vypouštění. Koncentrace a snížení tepu." },
        { time: "14:28", title: "Protažení - krk a ramena", content: "Prokružování hlavy do obou stran, kroužení ramen a rotace vršku těla. Volné záklony a předklony k protažení hrudníku a zad." },
        { time: "15:23", title: "Protažení - bedra a trup", content: "Kroužení boky se zaměřením na uvolnění oblasti pletence a zad. Jemné komíhání." },
        { time: "16:01", title: "Protažení - dolní končetiny", content: "Krouživé pohyby pro zahřátí kolen, přitahování těla ke kolenům v předklonu a snaha dotknout se zádů na zemi." }
      ],
      teorie: [
        { time: "5:39", title: "Struktura první části - stínování", content: "Prvních pět kol po jedné minutě je věnováno stínování na uvolnění svalů. Není potřeba dělat složité uhýbání, stačí plynulé hýbání." }
      ],
      tips: [
        { time: "6:03", title: "Důraz na uvolněnost", content: "Během stínování nesmí jít o maximální rychlost, ani silovost. Ruce se musí pouze rozehřát a připravit svaly na další zátěž." },
        { time: "14:12", title: "Práce s dechem po intervalu", content: "Technika dýchání pro regeneraci - hluboký nádech do břicha, podržet a nakonec zvolna vypustit dech." }
      ],
      wisdom: [
        { time: "3:27", title: "Podpora klubu a komunity", content: "Slova vděku směrem k cvičencům a sledujícím, s prosbou o věrnost a podporu klubu ve složitých a nečekaných těžkých dobách." }
      ]
    }
  },
  {
    id: "untAFyliJr4",
    title: "3. lekce",
    shortDescription: "Třetí online trénink zaměřený převážně na kroky s údery, sidestepy a přesnou techniku postojů...",
    fullText: "",
    duration: "1:37:30",
    summary: "Třetí online trénink zaměřený převážně na kroky s údery, sidestepy a přesnou techniku postojev, stejně jako trénink břišních a žeberních úderů. Trénink obsahuje dril rukou beze změny rozevření nohou v postoji a končí kondičním blokem na zemi (angličáky, kubánci, posilování ruce a nohy).",
    categories: {
      training: [
        { time: "7:57", title: "Boxerský běh a skipping", content: "Aktivní rozehřátí pomocí boxerského běhu na místě a následného skippingu as panáků (jumping jacks)." },
        { time: "9:43", title: "Kubánci a angličáky", content: "Leh na záda (kubánci, dotyky špiček), angličáky (kombinace z polohy klik a výskok) jako součást fyzického rozehřátí." },
        { time: "14:44", title: "Základní protažení celého těla", content: "Rotační a protahovací cviky - hlava do stran, ramena, kyčle, nohy v překážkovém sedu." },
        { time: "37:10", title: "Práce nohou - pohyb v postoji", content: "Posun vpřed a vzad beze změny šířky postoje - technika 'chůze po kolejích'. Nevytáčet při chůzi špičky." },
        { time: "43:40", title: "Pohyb nohou spojený s úderem", content: "Krok na stranu doplněný o direkt vzdálenější rukou, rotace." },
        { time: "45:11", title: "Krok se sidestepem a hák", content: "Během ústupu krokem proveden hákový úder z přední ruky za rotace vrchní nohy." },
        { time: "48:41", title: "Údery ze sedu do žeber", content: "Provádění úderů ve vymezené posílací poloze na břiše. Zafixuje zádové svalstvo a aktivuje trup." },
        { time: "1:01:24", title: "Údery na spodní žebra - do tvaru X", content: "Spodek, spodek, vršek, vršek. Cvičení cílené na kryt - podlomení soupeře na břiše, poté dokončení na hlavě." },
        { time: "1:07:25", title: "Přípravné nácviky - Kopy a kolena", content: "Tepnutí zadní nohou do front kicku s návratem a propnutým úderem." },
        { time: "1:12:31", title: "Posilování pro zpevnění a angličáky", content: "Kondiční část obsahuje cviky v podobě kliků, rotací, dynamické panáky a na konci 3 minuty čistých angličáků." }
      ],
      teorie: [
        { time: "5:42", title: "Zaměření na stabilitu nohou", content: "Většina tréninku je věnována technice kroku s přesností dopadu rukou ve stejném okamžiku (footwork)." },
        { time: "37:28", title: "Poloha loktů u žeber", content: "Zadní lokty by měly během pohybu neustále chránit vlastní střed těla a neroztahovat se do stříšek." },
        { time: "42:07", title: "Udržování šířky postoje za pohybu", content: "V žádném případě nepřekračovat osu ani nepokládat jednu nohu před druhou - udržet prostorovou šířku kolejí." }
      ],
      tips: [
        { time: "46:45", title: "Hák a loket v rovině", content: "Hák nenechávat spadnout dolů. Důležité je provádění v horizontální rovině pro účinek do správného místa a dobrý kryt." },
        { time: "58:40", title: "Bohýbání ruky při direktu na trup", content: "Při úderech do těla je třeba zápěstí lehce sklopit dovnitř do obloučku, jinak si ruku poškodíte nebezpečným zásahem." },
        { time: "1:34:23", title: "Hluboký nádech po cvičení", content: "Po tvrdém nasazení se musí zklidnit dýchání. Hluboký nádech nosem do břicha, podržet, pomalý výdech." }
      ],
      wisdom: [
        { time: "5:08", title: "Slib 'věrnost za věrnost'", content: "Aplikace ctností do života, slib 'věrnost za věrnost' jako základ spojení pro klub a bojovníky." }
      ]
    }
  },
  {
    id: "qU8Bm-5EKKA",
    title: "4. lekce",
    shortDescription: "Čtvrtý trénink je postaven na principech Muay Thai. Začíná dynamickým rozehřátím s angličáky...",
    fullText: "",
    duration: "1:34:29",
    summary: "Čtvrtý trénink je postaven na principech Muay Thai (umění osmi končetin). Začíná dynamickým rozehřátím s angličáky a posléze se rozebírají hlavně pokročilé úderové varianty loktů z obrany a utajený úder vnitřním loktem zezdola. Lekce dále zavádí techniku obloukových kolen a boční kop (sidekick). Cvičení je završeno kondičním tréninkem se židlí a metodickým zkoušením stojky na hlavě.",
    categories: {
      training: [
        { time: "8:01", title: "Rozehřívací kondiční formát", content: "Mix skippingu v mírném tempu s důrazem na propletené stínování vpřed do vzduchu. Mírné rozehřívací cvičení." },
        { time: "18:09", title: "Sprint angličáků na probuzení", content: "Dynamický blok krátkých sérií angličáků pro zvýšení intenzity a rychlého nabrání dechu." },
        { time: "22:28", title: "Dlouhé tažné protahování celého těla", content: "Klasická dynamická a statická sestava k důkladnému svalovému uvolnění. Zaklánění obratlů s hlubokým dýcháním." },
        { time: "42:00", title: "Základní postoj a lokty z obrany", content: "Tvorba loktů směřujících do obloučku s přední propnutou rukou, napodobující thajský klinč. Křížové lokty." },
        { time: "45:00", title: "Loketní kombinace do tvaru X", content: "Křížení horizontálního spodního vedení a druhého tlaku shora. Tvorba x-linií se skluzy loktů." },
        { time: "48:01", title: "Tajný vnitřní loket ze spodu", content: "Technika vnitřního loktu, u které dochází k propnutí lokte opačným směrem přímo vzhůru k bradě." },
        { time: "54:07", title: "Technika napřímených kolen", content: "Ostré nasazení vrženého kolene přímo do středu těla soupeře vodorovně kupředu, nikoliv jen vzhůru." },
        { time: "1:02:31", title: "Nácvik sidekicku (bočního kopu)", content: "Odmítaný, avšak účinný sidekick, vedený horizontálním propnutím se zaražením protivníka do defenzivy (přes židli)." },
        { time: "1:08:33", title: "Práce se židlí (kompozice pro nohy)", content: "Podlézací kočičí kliky, asistenční silová cvičení a protažení břišních rotací přes opěrné předloktí do lehu." },
        { time: "1:12:30", title: "Cvičení stojky na hlavě", content: "Technický základ pro stabilitu za využití 'třetího bodu' a dvou asistenčních záchytů - sestavení rovnostranného trojúhelníku." }
      ],
      teorie: [
        { time: "5:08", title: "Arzenál Muay Thai – Osm končetin", content: "Hlavní náplní je rozvoj úderů nejen pěstmi a nohama, ale zapojení přesných zásahů loktů a protažených kolenových vpichů." },
        { time: "52:53", title: "Udržení nečitelnosti postoje", content: "Základním pravidlem obrany je nenechat ruku nebo tělo ve vyosení úderu, protože nepřítel pak vytuší otevřený kryt a příští pohyb." },
        { time: "1:01:51", title: "Praktické výhody opomíjeného sidekicku", content: "Ačkoliv v MMA nebývá tak oblíbený jako v čínských stylech, tvoří pevnou distanc a dokáže naplno zadržet silového protivníka." }
      ],
      tips: [
        { time: "37:10", title: "Loket jako obloukové obejití", content: "Neúčinný je přímý sek se shora. Mnohem víc poškození vyvede loket vedený z boku v mírném oblouku jako obejití cizího předního krytu." },
        { time: "48:47", title: "Směřování vnitřního loktu", content: "Musí probudit propruženou ruku k rotaci dlaně nad sebe. Ideální pro rány zdola zezadu na krk z těsného uchycení u těla." },
        { time: "1:12:30", title: "Základ pro balanc ve stojce", content: "Váhu je nutné položit k rovině vzájemných ramen a obratlů; nikoliv na čelo. Vrchol hlavy slouží pouze jako opěrný tlumící bod do osy." }
      ],
      wisdom: [
        { time: "3:53", title: "Spolupráce se šampiony", content: "Budování silné trenérské platformy s cílem překonat statický domácí 'online strop' a začlenit osobnosti domácí MMA scény k obohacení každé lekce." }
      ]
    }
  },
  { id: "g13PSSzSmHk", title: "Lekce 5", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "bpZAyBQKwOA", title: "Lekce 6", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "ubjHVkRwkBs", title: "Lekce 7", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "1vYBkmIHOJs", title: "Lekce 8", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "EU0OjoD0kAs", title: "Lekce 9", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "qUWncnR2d30", title: "Lekce 10", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "2WkkZ7K7ffg", title: "Lekce 11", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "J-Fw2jTib_A", title: "Lekce 12", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "gPl8x5Sk4fo", title: "Lekce 13", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "kA_N6gTJni0", title: "Lekce 14", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "wv1eXzpyeSk", title: "Lekce 15", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "ENMngBfhTxc", title: "Lekce 16", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "oyXBCFX7XGU", title: "Lekce 17", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "U3h0WUD8SKQ", title: "Lekce 18", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "aacJOP_O8Yw", title: "Lekce 19", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
  { id: "ZlTDIjuNz5Y", title: "Lekce 20", shortDescription: "Popisek bude doplněn později...", fullText: "Detailní text a instrukce k tomuto tréninku budou doplněny později." },
];
