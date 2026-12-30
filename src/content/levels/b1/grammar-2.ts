import { frame } from "../../grammar-lessons.ts";
import type { GrammarSpec } from "../build.ts";

const study = (slug: string) => `https://studygerman.io/exercises/grammar/${slug}`;

export const GRAMMAR_2: GrammarSpec[] = [
  {
    slug: "passive-voice/present", title: "Passive: present", group: "Passive voice", tag: "VF", source: study("passive-voice/present"),
    summary: "Actions with werden + participle.",
    rule: "The action passive uses werden plus Partizip II. The active accusative object becomes the passive subject: Der Koch macht die Suppe → Die Suppe wird gemacht. Distinguish an action with werden from a resulting state with sein.",
    rows: [
      ["Die Tür ___ geöffnet. (Vorgangspassiv)", "wird", ["ist", "wird", "hat"]],
      ["Die Briefe ___ heute verschickt.", "werden", ["wird", "werdet", "werden"]],
      ["Das Auto wird ___.", "repariert", ["reparieren", "repariert", "reparierte"]],
      ["Der Salat ___ frisch gemacht. (werden)", "wird"],
      ["Die Zimmer werden ___. (putzen)", "geputzt"],
      ["Die Rechnung wird ___. (bezahlen)", "bezahlt"],
      ["Schreiben Sie im Präsens Passiv: Man öffnet den Laden.", "Der Laden wird geöffnet."],
      ["Schreiben Sie im Präsens Passiv: Man wäscht die Autos.", "Die Autos werden gewaschen."],
      ["Schreiben Sie im Präsens Passiv: Man repariert das Fahrrad.", "Das Fahrrad wird repariert."],
    ],
    more: [
      ["easy", "Hier ___ Deutsch gesprochen.", "wird", ["ist", "wird", "werden"]],
      ["easy", "Die Kinder ___ um vier abgeholt.", "werden", ["wird", "werden", "werdet"]],
      ["medium", "Das Brot ___ jeden Morgen gebacken. (werden)", "wird"],
      ["medium", "Die Wohnung wird ___. (renovieren)", "renoviert"],
      ["hard", "Schreiben Sie im Präsens Passiv: Man schreibt die Prüfung am Freitag.", "Die Prüfung wird am Freitag geschrieben."],
      ["hard", "Schreiben Sie im Präsens Passiv: Man liefert die Möbel morgen.", "Die Möbel werden morgen geliefert."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "From active to passive", head: ["Active: who does it?", "Passive: what happens?"],
          rows: [
            ["Der Koch macht {A:den} Salat.", "{N:Der} Salat *wird* *gemacht*."],
            ["Der Mechaniker repariert {A:das} Auto.", "{N:Das} Auto *wird* *repariert*."],
            ["Man spricht hier Deutsch.", "Hier *wird* Deutsch *gesprochen*."],
          ],
          note: "The accusative object becomes the subject, so den becomes der." },
        frame("Werden + participle", [["Das Auto", "*wird*", "heute", "*repariert*."], ["Hier", "*wird*", "Deutsch", "*gesprochen*."]]),
      ],
      points: [
        { title: "When the action matters more than the person", text: "Notices, instructions and processes often use the passive.", examples: [
          ["Die Tür *wird* um acht *geöffnet*.", "The door is opened at eight."],
          ["Hier *wird* nicht *geraucht*.", "No smoking here."],
          ["Die Briefe *werden* morgen *verschickt*.", "The letters are being sent tomorrow."],
        ] },
        { title: "Adding the person with von", text: "If you want to say who does it, use von + dative.", examples: [
          ["Das Essen *wird* von meinem Vater *gekocht*.", "The food is cooked by my father."],
          ["Der Brief *wird* vom Chef *unterschrieben*.", "The letter is signed by the boss."],
        ] },
        { title: "Action or result", text: "Werden + participle: it is happening. Sein + participle: the result.", examples: [
          ["Die Tür *wird* *geöffnet*.", "The door is being opened."],
          ["Die Tür *ist* *geöffnet*.", "The door is open."],
        ] },
      ],
      traps: [
        ["Das Auto ist gerade repariert.", "Das Auto *wird* gerade *repariert*.", "An action in progress needs werden."],
        ["Die Fenster wird geputzt.", "Die Fenster *werden* *geputzt*.", "Plural subject: werden."],
      ],
    },
  },
  {
    slug: "passive-voice/simple-past", title: "Passive: simple past", group: "Passive voice", tag: "VF", source: study("passive-voice/simple-past"),
    summary: "Reports and news with wurde and wurden.",
    rule: "Präteritum passive uses wurde/wurdest/wurde/wurden/wurdet/wurden plus Partizip II. The participle remains at the end. It is common in news and reports.",
    rows: [
      ["Der Brief ___ gestern geschickt.", "wurde", ["wird", "wurde", "worden"]],
      ["Die Fenster ___ am Montag geputzt.", "wurden", ["wurde", "werden", "wurden"]],
      ["Das Fahrrad wurde ___.", "repariert", ["reparieren", "reparierte", "repariert"]],
      ["Der Laden ___ um acht geöffnet. (werden, Präteritum)", "wurde"],
      ["Die Pakete ___ gestern gebracht. (werden, Präteritum)", "wurden"],
      ["Die Rechnung wurde ___. (bezahlen)", "bezahlt"],
      ["Schreiben Sie im Präteritum Passiv: Man öffnete die Tür.", "Die Tür wurde geöffnet."],
      ["Schreiben Sie im Präteritum Passiv: Man kochte die Suppe.", "Die Suppe wurde gekocht."],
      ["Schreiben Sie im Präteritum Passiv: Man putzte die Zimmer.", "Die Zimmer wurden geputzt."],
    ],
    more: [
      ["easy", "Das Haus ___ 1950 gebaut.", "wurde", ["wird", "wurde", "wurden"]],
      ["easy", "Die Gäste ___ gestern herzlich begrüßt.", "wurden", ["wurde", "wurden", "werden"]],
      ["medium", "Der Dieb wurde gestern ___. (fassen)", "gefasst"],
      ["medium", "Die Straße ___ letzte Woche gesperrt. (werden, Präteritum)", "wurde"],
      ["hard", "Schreiben Sie im Präteritum Passiv: Man rief den Arzt.", "Der Arzt wurde gerufen."],
      ["hard", "Schreiben Sie im Präteritum Passiv: Man verkaufte alle Tickets.", "Alle Tickets wurden verkauft."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Wurde", head: ["Person", "werden, Präteritum"], rows: [["ich", "wurde"], ["du", "wurdest"], ["er / sie / es", "wurde"], ["wir", "wurden"], ["ihr", "wurdet"], ["sie / Sie", "wurden"]] },
        frame("Wurde + participle", [["Das Haus", "*wurde*", "1920", "*gebaut*."], ["Die Gäste", "*wurden*", "am Bahnhof", "*abgeholt*."]]),
      ],
      points: [
        { title: "Common in news and reports", text: "You see the past passive in newspapers and history texts.", examples: [
          ["Das Rathaus *wurde* 1890 *gebaut*.", "The town hall was built in 1890."],
          ["Der Dieb *wurde* gestern *gefasst*.", "The thief was caught yesterday."],
          ["Zwei Personen *wurden* *verletzt*.", "Two people were injured."],
        ] },
        { title: "Same pattern, past form", text: "Swap wird for wurde, werden for wurden.", examples: [
          ["Die Tür *wurde* um acht *geöffnet*.", "The door was opened at eight."],
          ["Ich *wurde* zum Vorstellungsgespräch *eingeladen*.", "I was invited to the job interview."],
          ["Die Fenster *wurden* letzte Woche *geputzt*.", "The windows were cleaned last week."],
        ] },
      ],
      traps: [
        ["Das Haus wurde gebaut worden.", "Das Haus *wurde* *gebaut*.", "The Präteritum passive has no worden."],
        ["Die Briefe wurde verschickt.", "Die Briefe *wurden* *verschickt*.", "Plural: wurden."],
      ],
    },
  },
  {
    slug: "passive-voice/future", title: "Passive: future", group: "Passive voice", tag: "VF", source: study("passive-voice/future"),
    summary: "Sentence frames with werden twice.",
    rule: "Futur I passive uses a conjugated werden, the action participle, and final werden: Der Laden wird geöffnet werden. The repeated auxiliary is grammatical. In everyday speech the present passive with a time phrase is more common.",
    rows: [
      ["Der Laden ___ morgen geöffnet werden.", "wird", ["werden", "wird", "worden"]],
      ["Die Briefe werden morgen verschickt ___.", "werden", ["worden", "wurde", "werden"]],
      ["Das Haus wird später ___ werden.", "verkauft", ["verkaufen", "verkauft", "verkaufte"]],
      ["Die Zimmer ___ gereinigt werden. (Futur I Passiv)", "werden"],
      ["Das Auto wird repariert ___. (Futur I Passiv)", "werden"],
      ["Der Antrag wird morgen ___ werden. (prüfen)", "geprüft"],
      ["Setzen Sie ins Futur I Passiv: Die Tür wird geöffnet.", "Die Tür wird geöffnet werden."],
      ["Setzen Sie ins Futur I Passiv: Die Häuser werden gebaut.", "Die Häuser werden gebaut werden."],
      ["Setzen Sie ins Futur I Passiv: Das Paket wird geliefert.", "Das Paket wird geliefert werden."],
    ],
    more: [
      ["easy", "Die Straße ___ nächstes Jahr gebaut werden.", "wird", ["wird", "werden", "wurde"]],
      ["easy", "Die Ergebnisse werden morgen ___ werden.", "veröffentlicht", ["veröffentlichen", "veröffentlicht", "veröffentlichte"]],
      ["medium", "Die Gäste ___ am Bahnhof abgeholt werden. (Futur I Passiv)", "werden"],
      ["medium", "Der Termin wird verschoben ___. (Futur I Passiv)", "werden"],
      ["hard", "Setzen Sie ins Futur I Passiv: Der Brief wird geschrieben.", "Der Brief wird geschrieben werden."],
      ["hard", "Setzen Sie ins Futur I Passiv: Die Fenster werden geputzt.", "Die Fenster werden geputzt werden."],
    ],
    lesson: {
      visuals: [
        frame("Werden twice", [["Die Brücke", "*wird*", "nächstes Jahr", "*gebaut werden*."], ["Die Ergebnisse", "*werden*", "morgen", "*veröffentlicht werden*."]]),
        { kind: "table", title: "What people usually say", head: ["Futur I passive", "Present passive + time word"],
          rows: [["Die Straße *wird* morgen *gesperrt werden*.", "Die Straße *wird* morgen *gesperrt*."]] },
      ],
      points: [
        { title: "Werden at the start and at the end", text: "Conjugated werden in position 2. Participle and werden at the end.", examples: [
          ["Das Paket *wird* morgen *geliefert werden*.", "The parcel will be delivered tomorrow."],
          ["Die Regeln *werden* *geändert werden*.", "The rules will be changed."],
          ["Der Termin *wird* *verschoben werden*.", "The appointment will be postponed."],
        ] },
        { title: "In speech, the present is enough", text: "A time word already shows the future.", examples: [
          ["Das Paket *wird* morgen *geliefert*.", "The parcel is being delivered tomorrow."],
          ["Die Straße *wird* nächste Woche *gebaut*.", "The road is being built next week."],
          ["Die neue Brücke *wird* 2028 *eröffnet*.", "The new bridge opens in 2028."],
        ] },
      ],
      traps: [
        ["Das Haus wird gebaut wird.", "Das Haus *wird* *gebaut werden*.", "At the end: the infinitive werden."],
        ["Das Haus wird werden gebaut.", "Das Haus *wird* *gebaut werden*.", "Participle first, then werden."],
      ],
    },
  },
  {
    slug: "passive-voice/perfect", title: "Passive: perfect", group: "Passive voice", tag: "VF", source: study("passive-voice/perfect"),
    summary: "Practice with ist/sind + participle + worden.",
    rule: "Perfekt action passive uses sein + Partizip II + worden, not geworden: Die Tür ist geöffnet worden. Geworden belongs to werden meaning become.",
    rows: [
      ["Die Tür ___ geöffnet worden.", "ist", ["hat", "ist", "wird"]],
      ["Die Briefe sind verschickt ___.", "worden", ["geworden", "wurden", "worden"]],
      ["Das Auto ist ___ worden.", "repariert", ["reparieren", "repariert", "reparierte"]],
      ["Die Fenster ___ geputzt worden.", "sind"],
      ["Die Rechnung ist bezahlt ___.", "worden"],
      ["Das Essen ist ___ worden. (kochen)", "gekocht"],
      ["Setzen Sie ins Perfekt Passiv: Der Laden wird geöffnet.", "Der Laden ist geöffnet worden."],
      ["Setzen Sie ins Perfekt Passiv: Die Pakete werden gebracht.", "Die Pakete sind gebracht worden."],
      ["Setzen Sie ins Perfekt Passiv: Das Fahrrad wird repariert.", "Das Fahrrad ist repariert worden."],
    ],
    more: [
      ["easy", "Der Brief ___ geschrieben worden.", "ist", ["hat", "ist", "sind"]],
      ["easy", "Die Kinder sind abgeholt ___.", "worden", ["geworden", "worden", "wurden"]],
      ["medium", "Die Straße ___ gesperrt worden. (sein)", "ist"],
      ["medium", "Das Paket ist gestern ___ worden. (liefern)", "geliefert"],
      ["hard", "Setzen Sie ins Perfekt Passiv: Die Suppe wird gekocht.", "Die Suppe ist gekocht worden."],
      ["hard", "Setzen Sie ins Perfekt Passiv: Die Gäste werden eingeladen.", "Die Gäste sind eingeladen worden."],
    ],
    lesson: {
      visuals: [
        frame("Sein + participle + worden", [["Die Tür", "*ist*", "schon", "*geöffnet worden*."], ["Die Pakete", "*sind*", "gestern", "*gebracht worden*."]]),
        { kind: "table", title: "Worden or geworden?", head: ["Meaning", "Form", "Example"],
          rows: [["become", "geworden", "Er ist Arzt *geworden*."], ["passive", "worden", "Er ist operiert *worden*."]] },
      ],
      points: [
        { title: "Sein + participle + worden", text: "Something has been done.", examples: [
          ["Mein Fahrrad *ist* *gestohlen worden*.", "My bike has been stolen."],
          ["Die Rechnung *ist* schon *bezahlt worden*.", "The bill has already been paid."],
          ["Wir *sind* nicht *informiert worden*.", "We weren't informed."],
        ] },
        { title: "Worden only after a participle", text: "Geworden means become. Worden is only for the passive.", examples: [
          ["Das Haus *ist* *verkauft worden*.", "The house has been sold."],
          ["Das Wetter *ist* schlecht *geworden*.", "The weather has turned bad."],
          ["Ist das Paket schon *abgeholt worden*?", "Has the parcel been collected yet?"],
        ] },
      ],
      traps: [
        ["Die Tür hat geöffnet worden.", "Die Tür *ist* *geöffnet worden*.", "The passive Perfekt always uses sein."],
        ["Das Auto ist repariert geworden.", "Das Auto *ist* *repariert worden*.", "Passive: worden, without ge-."],
      ],
    },
  },
  {
    slug: "passive-voice/modal", title: "Passive with modal verbs", group: "Passive voice", tag: "VF",
    summary: "Rules and instructions: Das muss gemacht werden.",
    rule: "With a modal verb, the passive ends with participle + werden: Der Müll muss getrennt werden. The modal verb is conjugated in position 2. In the past only the modal changes: Der Müll musste getrennt werden.",
    rows: [
      ["Die Rechnung muss bis Freitag bezahlt ___.", "werden", ["worden", "werden", "wird"]],
      ["Hier ___ nicht geraucht werden.", "darf", ["darf", "wird", "ist"]],
      ["Das Formular kann online ___ werden.", "ausgefüllt", ["ausfüllen", "ausgefüllt", "ausgefüllte"]],
      ["Die Fenster ___ jeden Monat geputzt werden. (müssen)", "müssen"],
      ["Das Problem kann schnell ___ werden. (lösen)", "gelöst"],
      ["Der Termin ___ leider verschoben werden. (müssen, Präteritum)", "musste"],
      ["Schreiben Sie im Passiv: Man muss den Antrag unterschreiben.", "Der Antrag muss unterschrieben werden."],
      ["Schreiben Sie im Passiv: Man kann die Tickets online kaufen.", "Die Tickets können online gekauft werden."],
      ["Schreiben Sie im Passiv: Man darf hier nicht parken.", "Hier darf nicht geparkt werden."],
    ],
    more: [
      ["easy", "Das Paket soll morgen ___ werden.", "geliefert", ["liefern", "geliefert", "lieferte"]],
      ["easy", "Die Hausaufgaben müssen heute ___ werden.", "gemacht", ["gemacht", "machen", "gemachte"]],
      ["medium", "Die Medikamente ___ kühl gelagert werden. (sollen)", "sollen"],
      ["medium", "Die Tür konnte nicht ___ werden. (öffnen)", "geöffnet"],
      ["hard", "Schreiben Sie im Passiv: Man soll das Altpapier sammeln.", "Das Altpapier soll gesammelt werden."],
      ["hard", "Schreiben Sie im Passiv: Man musste das Spiel absagen.", "Das Spiel musste abgesagt werden."],
    ],
    lesson: {
      visuals: [
        frame("Modal + participle + werden", [["Der Antrag", "*muss*", "bis Montag", "*abgegeben werden*."], ["Hier", "*darf*", "nicht", "*geparkt werden*."], ["Das Problem", "*konnte*", "schnell", "*gelöst werden*."]]),
        { kind: "table", title: "Active or passive?", head: ["Active with man", "Passive"],
          rows: [["Man *muss* den Müll trennen.", "Der Müll *muss* getrennt *werden*."], ["Man *kann* das online machen.", "Das *kann* online gemacht *werden*."], ["Man *darf* hier nicht rauchen.", "Hier *darf* nicht geraucht *werden*."]] },
      ],
      points: [
        { title: "Rules, instructions and notices", text: "Signs, house rules and official letters often use the passive with a modal verb.", examples: [
          ["Der Ausweis *muss* immer *mitgebracht werden*.", "Your ID must always be brought along."],
          ["Die Bücher *können* bis 18 Uhr *zurückgegeben werden*.", "The books can be returned until 6 pm."],
          ["Die Treppe *darf* nicht als Abstellplatz *genutzt werden*.", "The stairs must not be used for storage."],
        ] },
        { title: "Past: only the modal changes", text: "Put the modal verb in the Präteritum. Participle + werden stay at the end.", examples: [
          ["Das Konzert *musste* *abgesagt werden*.", "The concert had to be cancelled."],
          ["Der Fehler *konnte* schnell *gefunden werden*.", "The mistake could be found quickly."],
          ["Die Straße *sollte* im Mai *repariert werden*.", "The road was supposed to be repaired in May."],
        ] },
      ],
      traps: [
        ["Der Müll muss getrennt worden.", "Der Müll *muss* getrennt *werden*.", "After a modal verb use the infinitive werden."],
        ["Die Fenster muss geputzt werden.", "Die Fenster *müssen* geputzt werden.", "Plural subject: müssen."],
        ["Das kann werden gemacht.", "Das *kann* gemacht *werden*.", "Participle first, werden last."],
      ],
    },
  },
  {
    slug: "clauses/relative", title: "Relative clauses", group: "Clauses", tag: "VP",
    summary: "Describe people and things with der, die, das and a preposition.",
    rule: "A relative clause describes a noun. The relative pronoun takes its gender and number from the noun and its case from its role in the relative clause: der Mann, den ich kenne. A preposition comes first: die Stadt, in der ich wohne. The verb goes to the end. Dative plural is denen.",
    rows: [
      ["Das ist der Kollege, ___ mir immer hilft.", "der", ["den", "der", "dem"]],
      ["Die Wohnung, ___ wir gemietet haben, ist hell.", "die", ["der", "die", "den"]],
      ["Das Kind, ___ ich ein Buch geschenkt habe, freut sich.", "dem", ["das", "dem", "den"]],
      ["Der Film, ___ wir gestern gesehen haben, war lang. (Relativpronomen)", "den"],
      ["Die Stadt, in ___ ich geboren bin, ist klein. (Relativpronomen)", "der"],
      ["Die Freunde, mit ___ ich Fußball spiele, kommen aus Polen. (Relativpronomen)", "denen"],
      ["Verbinden Sie mit einem Relativsatz: Das ist meine Nachbarin. Sie hat einen Hund.", "Das ist meine Nachbarin, die einen Hund hat."],
      ["Verbinden Sie mit einem Relativsatz: Hier ist das Buch. Ich habe dir von dem Buch erzählt.", "Hier ist das Buch, von dem ich dir erzählt habe."],
      ["Verbinden Sie mit einem Relativsatz: Ich suche einen Job. Ich kann in dem Job viel lernen.", "Ich suche einen Job, in dem ich viel lernen kann."],
    ],
    more: [
      ["easy", "Wie heißt der Arzt, ___ du empfohlen hast?", "den", ["der", "den", "dem"]],
      ["easy", "Die Leute, ___ neben uns wohnen, sind sehr nett.", "die", ["die", "denen", "der"]],
      ["medium", "Das ist die Frau, ___ ich meinen Schlüssel gegeben habe. (Relativpronomen)", "der"],
      ["medium", "Das Hotel, ___ wir übernachtet haben, war günstig. (in + Relativpronomen)", "in dem"],
      ["hard", "Verbinden Sie mit einem Relativsatz: Ich habe einen Freund. Ich telefoniere jeden Tag mit ihm.", "Ich habe einen Freund, mit dem ich jeden Tag telefoniere."],
      ["hard", "Verbinden Sie mit einem Relativsatz: Das sind die Kinder. Ich habe den Kindern geholfen.", "Das sind die Kinder, denen ich geholfen habe."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Relative pronouns", head: ["", "Masculine", "Neuter", "Feminine", "Plural"],
          rows: [["Nominative", "{N:der}", "{N:das}", "{N:die}", "{N:die}"], ["Accusative", "{A:den}", "{A:das}", "{A:die}", "{A:die}"], ["Dative", "{D:dem}", "{D:dem}", "{D:der}", "{D:denen}"]],
          note: "They look like the definite articles, except the dative plural: denen." },
        { kind: "table", title: "Same man, different case", head: ["Main clause", "Relative clause"],
          rows: [["Das ist der Mann,", "{N:der} neben mir wohnt."], ["Das ist der Mann,", "{A:den} ich gestern getroffen habe."], ["Das ist der Mann,", "{D:dem} ich geholfen habe."], ["Das ist der Mann,", "mit {D:dem} ich arbeite."]] },
      ],
      points: [
        { title: "Gender from the noun, case from the clause", text: "Ask what the pronoun does in the relative clause. Subject: nominative. Object: accusative. After helfen, danken or a dative preposition: dative.", examples: [
          ["Die Ärztin, {N:die} mich behandelt hat, war sehr freundlich.", "The doctor who treated me was very friendly."],
          ["Der Pullover, {A:den} ich gekauft habe, ist zu klein.", "The jumper I bought is too small."],
          ["Die Kinder, {D:denen} wir helfen, lernen schnell.", "The children we help learn quickly."],
        ] },
        { title: "The preposition comes first", text: "If the verb needs a preposition, put it before the relative pronoun. English often leaves it at the end.", examples: [
          ["Das ist die Firma, für {A:die} ich arbeite.", "That's the company I work for."],
          ["Wie heißt das Café, in {D:dem} wir uns getroffen haben?", "What's the name of the café where we met?"],
          ["Das sind Probleme, über {A:die} man reden muss.", "Those are problems you have to talk about."],
        ] },
        { title: "Wo and was", text: "After a place you can use wo. After alles, nichts, etwas and das use was.", examples: [
          ["Berlin ist die Stadt, *wo* ich studiert habe.", "Berlin is the city where I studied."],
          ["Das ist alles, *was* ich weiß.", "That's all I know."],
        ] },
      ],
      traps: [
        ["der Mann, der ich kenne", "der Mann, {A:den} ich kenne", "Kennen needs an object: accusative den."],
        ["die Leute, mit die ich arbeite", "die Leute, mit {D:denen} ich arbeite", "Mit takes the dative, and the dative plural is denen."],
        ["das Buch, das ich habe gelesen", "das Buch, das ich gelesen *habe*", "The conjugated verb goes to the end."],
      ],
    },
  },
  {
    slug: "clauses/purpose", title: "Purpose: um … zu and damit", group: "Clauses", tag: "VP",
    summary: "Say why you do something with um … zu, damit and zum + noun.",
    rule: "Um … zu + infinitive expresses a purpose when both parts have the same subject: Ich lerne, um die Prüfung zu bestehen. With a different subject use damit with the verb at the end: Ich erkläre es, damit du es verstehst. Zum + noun is a short form: Geld zum Reisen.",
    rows: [
      ["Ich spare Geld, ___ ein Auto zu kaufen.", "um", ["um", "damit", "für"]],
      ["Ich spreche langsam, ___ alle mich verstehen.", "damit", ["um", "damit", "weil"]],
      ["Sie geht in den Park, um zu ___.", "joggen", ["joggt", "joggen", "gejoggt"]],
      ["Er fährt nach Köln, um seine Oma ___. (besuchen)", "zu besuchen"],
      ["Wir stehen früh auf, um den Zug nicht ___. (verpassen)", "zu verpassen"],
      ["Ich mache das Licht an, ___ die Kinder keine Angst haben.", "damit"],
      ["Verbinden Sie mit um … zu: Ich lerne Deutsch. Ich will in Deutschland studieren.", "Ich lerne Deutsch, um in Deutschland zu studieren."],
      ["Verbinden Sie mit damit: Ich schreibe dir die Adresse auf. Du findest den Weg.", "Ich schreibe dir die Adresse auf, damit du den Weg findest."],
      ["Verbinden Sie mit um … zu: Sie ruft an. Sie will einen Termin vereinbaren.", "Sie ruft an, um einen Termin zu vereinbaren."],
    ],
    more: [
      ["easy", "Wir brauchen einen Schlüssel, ___ die Tür aufzumachen.", "um", ["damit", "um", "zu"]],
      ["easy", "Mach das Fenster zu, ___ es nicht so kalt ist.", "damit", ["um", "damit", "dass"]],
      ["medium", "Ich gehe zur Bank, um Geld ___. (abheben)", "abzuheben"],
      ["medium", "Die Lehrerin wiederholt die Regel, ___ alle sie verstehen.", "damit"],
      ["hard", "Verbinden Sie mit damit: Wir kaufen ein großes Auto. Die Kinder haben Platz.", "Wir kaufen ein großes Auto, damit die Kinder Platz haben."],
      ["hard", "Verbinden Sie mit um … zu: Er trainiert jeden Tag. Er will den Marathon schaffen.", "Er trainiert jeden Tag, um den Marathon zu schaffen."],
    ],
    lesson: {
      visuals: [
        { kind: "steps", title: "Um … zu or damit?", steps: [
          ["Same subject in both parts?", "um … zu", "Ich spare, *um* zu reisen."],
          ["A new subject?", "damit", "Ich spare, *damit* meine Kinder studieren können."],
          ["Only a short noun?", "zum + noun", "Ich brauche Geld *zum* Reisen."],
        ] },
        { kind: "table", title: "Word order", head: ["Main clause", "Purpose"],
          rows: [["Ich lerne viel,", "*um* die Prüfung *zu bestehen*."], ["Ich lerne viel,", "*damit* meine Eltern stolz *sind*."]] },
      ],
      points: [
        { title: "Same subject: um … zu", text: "The purpose clause has no subject of its own. Zu + infinitive goes to the end.", examples: [
          ["Ich gehe früh ins Bett, *um* fit *zu sein*.", "I go to bed early so as to be fit."],
          ["Er nimmt das Fahrrad, *um* Geld *zu sparen*.", "He takes his bike to save money."],
          ["Wir fahren in die Stadt, *um* *einzukaufen*.", "We're going into town to do some shopping."],
        ] },
        { title: "Different subject: damit", text: "Damit starts a subordinate clause with its own subject and the verb at the end.", examples: [
          ["Ich erkläre es noch einmal, *damit* du es *verstehst*.", "I'll explain it again so that you understand."],
          ["Sie spricht laut, *damit* alle sie *hören*.", "She speaks loudly so that everyone can hear her."],
          ["Wir gehen leise, *damit* das Baby nicht *aufwacht*.", "We walk quietly so that the baby doesn't wake up."],
        ] },
      ],
      traps: [
        ["Ich lerne, um ich die Prüfung bestehe.", "Ich lerne, *um* die Prüfung *zu bestehen*.", "Um … zu has no subject and no conjugated verb."],
        ["Ich spreche langsam, um du mich verstehst.", "Ich spreche langsam, *damit* du mich *verstehst*.", "A new subject needs damit."],
        ["Ich gehe zum Supermarkt für Milch kaufen.", "Ich gehe zum Supermarkt, *um* Milch *zu kaufen*.", "Für + infinitive is not German. Use um … zu."],
      ],
    },
  },
  {
    slug: "clauses/time", title: "Time clauses", group: "Clauses", tag: "VP",
    summary: "Order events with bevor, nachdem, während, seit, bis and sobald.",
    rule: "Time conjunctions start a subordinate clause with the verb at the end. Bevor means before, nachdem after, während at the same time, seit since, bis until and sobald as soon as. Nachdem needs an earlier tense than the main clause.",
    rows: [
      ["___ du gehst, mach bitte das Licht aus.", "Bevor", ["Bevor", "Nachdem", "Seit"]],
      ["___ ich koche, höre ich Radio.", "Während", ["Bis", "Während", "Seit"]],
      ["Warte hier, ___ ich zurückkomme.", "bis", ["seit", "bis", "während"]],
      ["___ ich in Leipzig wohne, fahre ich mehr Fahrrad. (since)", "Seit"],
      ["Ruf mich an, ___ du angekommen bist. (as soon as)", "sobald"],
      ["___ wir gegessen hatten, gingen wir spazieren. (after)", "Nachdem"],
      ["Verbinden Sie mit bevor: Ich frühstücke. Dann gehe ich zur Arbeit.", "Bevor ich zur Arbeit gehe, frühstücke ich.|Ich frühstücke, bevor ich zur Arbeit gehe."],
      ["Verbinden Sie mit während: Er fährt Auto. Gleichzeitig hört er Musik.", "Während er Auto fährt, hört er Musik.|Er hört Musik, während er Auto fährt."],
      ["Verbinden Sie mit seit: Sie hat ein Kind. Seitdem schläft sie weniger.", "Seit sie ein Kind hat, schläft sie weniger.|Sie schläft weniger, seit sie ein Kind hat."],
    ],
    more: [
      ["easy", "Ich bleibe im Büro, ___ die Arbeit fertig ist.", "bis", ["bis", "seit", "bevor"]],
      ["easy", "___ er Rentner ist, reist er viel.", "Seit", ["Seit", "Bis", "Bevor"]],
      ["medium", "Zieh dich warm an, ___ du rausgehst. (before)", "bevor"],
      ["medium", "___ die Kinder schlafen, räumen wir auf. (while)", "Während"],
      ["hard", "Verbinden Sie mit sobald: Der Regen hört auf. Wir gehen los.", "Sobald der Regen aufhört, gehen wir los.|Wir gehen los, sobald der Regen aufhört."],
      ["hard", "Verbinden Sie mit bis: Wir warten. Der Bus kommt.", "Wir warten, bis der Bus kommt."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "When does it happen?", head: ["Conjunction", "Meaning", "Example"],
          rows: [["bevor", "before", "*Bevor* ich gehe, rufe ich dich an."], ["nachdem", "after", "*Nachdem* ich gegessen habe, gehe ich."], ["während", "at the same time", "*Während* er kocht, singt er."], ["seit", "since, until now", "*Seit* sie hier wohnt, ist sie glücklich."], ["bis", "until", "Warte, *bis* ich komme."], ["sobald", "as soon as", "*Sobald* ich Zeit habe, melde ich mich."]] },
      ],
      points: [
        { title: "Verb at the end, then verb first", text: "In the time clause the verb goes to the end. If the time clause comes first, the main clause starts with its verb.", examples: [
          ["*Bevor* ich schlafen *gehe*, lese ich noch.", "Before I go to sleep, I read a little."],
          ["*Während* du *duschst*, mache ich Kaffee.", "While you're having a shower, I'll make coffee."],
          ["*Sobald* der Film *anfängt*, schalte ich das Handy aus.", "As soon as the film starts, I turn off my phone."],
        ] },
        { title: "Seit and bis", text: "Seit links a starting point to now and usually takes the present tense. Bis marks the end point.", examples: [
          ["*Seit* ich Sport *mache*, schlafe ich besser.", "Since I've been doing sport, I sleep better."],
          ["Wir bleiben, *bis* der Regen *aufhört*.", "We'll stay until the rain stops."],
          ["*Seit* er in Rente *ist*, hat er viel Zeit.", "Since he retired, he has had a lot of time."],
        ] },
      ],
      traps: [
        ["Bevor ich gehe, ich rufe dich an.", "*Bevor* ich gehe, *rufe* ich dich an.", "After the time clause the main clause starts with the verb."],
        ["Warte, bis ich bin fertig.", "Warte, *bis* ich fertig *bin*.", "Bis starts a subordinate clause: verb at the end."],
        ["Nachdem ich esse, gehe ich.", "*Nachdem* ich *gegessen habe*, gehe ich.", "Nachdem needs an earlier tense."],
      ],
    },
  },
  {
    slug: "clauses/reasons-results", title: "Contrast and result", group: "Clauses", tag: "VP",
    summary: "Link contrasts and results with obwohl, trotzdem, deshalb and sodass.",
    rule: "Weil, obwohl and sodass start a subordinate clause with the verb at the end. Deshalb, darum and trotzdem are adverbs: they take position 1 and the verb follows at once. Obwohl and trotzdem express a contrast; deshalb and sodass a result.",
    rows: [
      ["___ es regnet, gehen wir spazieren.", "Obwohl", ["Weil", "Obwohl", "Trotzdem"]],
      ["Ich bin krank, ___ bleibe ich zu Hause.", "deshalb", ["deshalb", "obwohl", "weil"]],
      ["Er war müde, ___ ging er ins Kino.", "trotzdem", ["deshalb", "trotzdem", "obwohl"]],
      ["Sie hat viel gelernt, ___ sie die Prüfung bestanden hat. (result)", "sodass|so dass"],
      ["Ich komme mit, ___ ich keine Zeit habe. (contrast)", "obwohl"],
      ["Der Bus kam nicht, ___ nahmen wir ein Taxi. (result, adverb)", "deshalb|darum|deswegen|daher|also"],
      ["Verbinden Sie mit obwohl: Er ist reich. Er ist nicht glücklich.", "Obwohl er reich ist, ist er nicht glücklich.|Er ist nicht glücklich, obwohl er reich ist."],
      ["Verbinden Sie mit trotzdem: Das Wetter ist schlecht. Wir machen ein Picknick.", "Das Wetter ist schlecht, trotzdem machen wir ein Picknick.|Das Wetter ist schlecht. Trotzdem machen wir ein Picknick."],
      ["Verbinden Sie mit deshalb: Ich habe den Bus verpasst. Ich bin zu spät gekommen.", "Ich habe den Bus verpasst, deshalb bin ich zu spät gekommen.|Ich habe den Bus verpasst. Deshalb bin ich zu spät gekommen."],
    ],
    more: [
      ["easy", "Wir bleiben drinnen, ___ es so kalt ist.", "weil", ["weil", "deshalb", "trotzdem"]],
      ["easy", "Es war laut, ___ ich nicht schlafen konnte.", "sodass", ["sodass", "deshalb", "obwohl"]],
      ["medium", "___ sie Vegetarierin ist, hat sie das Fleisch probiert. (contrast)", "Obwohl"],
      ["medium", "Ich habe Kopfschmerzen, ___ gehe ich heute nicht zur Arbeit. (result, adverb)", "deshalb|darum|deswegen|daher|also"],
      ["hard", "Verbinden Sie mit sodass: Es hat stark geschneit. Die Schule war geschlossen.", "Es hat stark geschneit, sodass die Schule geschlossen war."],
      ["hard", "Verbinden Sie mit trotzdem: Ich habe wenig Geld. Ich fahre in den Urlaub.", "Ich habe wenig Geld, trotzdem fahre ich in den Urlaub.|Ich habe wenig Geld. Trotzdem fahre ich in den Urlaub."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Two kinds of linking words", head: ["Meaning", "Verb at the end", "Verb comes next"],
          rows: [["contrast", "*obwohl* es regnet", "*trotzdem* gehe ich"], ["result", "*sodass* ich bleibe", "*deshalb* bleibe ich"], ["reason", "*weil* ich müde bin", "–"]] },
        frame("Adverb in position 1", [["Trotzdem", "*gehe*", "ich", "*spazieren*."], ["Deshalb", "*bleibe*", "ich heute", "zu Hause."]]),
      ],
      points: [
        { title: "Obwohl and trotzdem", text: "Both say that something happens against expectation. Obwohl sends the verb to the end; after trotzdem the verb comes next.", examples: [
          ["*Obwohl* ich müde *bin*, gehe ich ins Training.", "Although I'm tired, I'm going to training."],
          ["Ich bin müde. *Trotzdem* *gehe* ich ins Training.", "I'm tired. I'm going to training anyway."],
          ["Sie ist gekommen, *obwohl* sie krank *war*.", "She came even though she was ill."],
        ] },
        { title: "Deshalb and sodass", text: "Both introduce a result. Deshalb starts a main clause; sodass starts a subordinate clause.", examples: [
          ["Es regnet, *deshalb* *nehme* ich den Schirm.", "It's raining, so I'm taking the umbrella."],
          ["Der Zug hatte Verspätung, *sodass* ich den Anschluss *verpasste*.", "The train was late, so I missed my connection."],
          ["Er spricht *so* schnell, *dass* ich nichts *verstehe*.", "He speaks so fast that I don't understand anything."],
        ] },
      ],
      traps: [
        ["Obwohl es regnet, wir gehen raus.", "*Obwohl* es regnet, *gehen* wir raus.", "After a subordinate clause the main clause starts with the verb."],
        ["Trotzdem ich gehe raus.", "*Trotzdem* *gehe* ich raus.", "Trotzdem takes position 1, so the verb comes next."],
        ["Ich bin krank, deshalb ich bleibe zu Hause.", "Ich bin krank, *deshalb* *bleibe* ich zu Hause.", "Deshalb is followed directly by the verb."],
      ],
    },
  },
  {
    slug: "cases/genitive", title: "Genitive and wegen, trotz, während", group: "Cases", tag: "KA",
    summary: "Show who something belongs to and use the genitive prepositions of written German.",
    rule: "The genitive answers wessen? Masculine and neuter use des or eines, and the noun adds -s or -es: des Vaters, des Kindes. Feminine and plural use der. Wegen, trotz, während and innerhalb take the genitive in writing: wegen des Wetters. In speech people often use von + dative instead.",
    rows: [
      ["Das ist das Auto ___ Nachbarn. (der Nachbar)", "des", ["dem", "des", "der"]],
      ["Die Farbe ___ Jacke gefällt mir.", "der", ["die", "der", "des"]],
      ["___ des Regens bleiben wir zu Hause.", "Wegen", ["Wegen", "Mit", "Seit"]],
      ["Trotz ___ Kälte gehen wir schwimmen. (die)", "der"],
      ["Während ___ Urlaubs habe ich viel gelesen. (mein)", "meines"],
      ["Das ist das Zimmer ___ Kinder. (die, Plural)", "der"],
      ["Schreiben Sie mit Genitiv: das Fahrrad von meinem Bruder", "das Fahrrad meines Bruders"],
      ["Schreiben Sie mit wegen: Es gibt einen Stau. Wir kommen später.", "Wegen des Staus kommen wir später.|Wir kommen wegen des Staus später."],
      ["Schreiben Sie mit trotz: Das Wetter ist schlecht. Wir machen einen Ausflug.", "Trotz des schlechten Wetters machen wir einen Ausflug.|Wir machen trotz des schlechten Wetters einen Ausflug."],
    ],
    more: [
      ["easy", "Der Name ___ Hotels ist schwer zu merken.", "des", ["des", "der", "dem"]],
      ["easy", "Das Ende ___ Films war traurig.", "des", ["dem", "der", "des"]],
      ["medium", "Innerhalb ___ Woche bekommen Sie eine Antwort. (eine)", "einer"],
      ["medium", "Die Wohnung ___ Eltern ist sehr groß. (meine, Plural)", "meiner"],
      ["hard", "Schreiben Sie mit Genitiv: das Büro von der Chefin", "das Büro der Chefin"],
      ["hard", "Schreiben Sie mit während: Wir haben im Sommer gearbeitet. (der Sommer)", "Während des Sommers haben wir gearbeitet.|Wir haben während des Sommers gearbeitet."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Genitive articles", head: ["", "Masculine", "Neuter", "Feminine", "Plural"],
          rows: [["Nominative", "{N:der} Vater", "{N:das} Kind", "{N:die} Mutter", "{N:die} Eltern"], ["Genitive", "*des* Vater*s*", "*des* Kind*es*", "*der* Mutter", "*der* Eltern"], ["With ein / mein", "*eines* Vater*s*", "*eines* Kind*es*", "*einer* Mutter", "*meiner* Eltern"]],
          note: "Masculine and neuter nouns add -s or -es. Feminine and plural nouns do not change." },
        { kind: "table", title: "Genitive prepositions", head: ["Preposition", "Meaning", "Example"],
          rows: [["wegen", "because of", "*wegen* des Streiks"], ["trotz", "despite", "*trotz* des Regens"], ["während", "during", "*während* der Reise"], ["innerhalb", "within", "*innerhalb* einer Stunde"]] },
      ],
      points: [
        { title: "Whose? The genitive", text: "The genitive follows the noun it belongs to. With names, just add -s: Annas Wohnung.", examples: [
          ["Das ist die Tasche *der* Lehrerin.", "That's the teacher's bag."],
          ["Der Preis *des* Ticket*s* ist gestiegen.", "The price of the ticket has gone up."],
          ["*Annas* Bruder wohnt in Wien.", "Anna's brother lives in Vienna."],
        ] },
        { title: "In writing and in speech", text: "Letters, news and reports use the genitive. In conversation von + dative is common.", examples: [
          ["Das Auto *meines* Vater*s* ist alt.", "My father's car is old."],
          ["Das Auto von {D:meinem} Vater ist alt.", "My dad's car is old."],
          ["*Wegen* des Wetter*s* fällt das Spiel aus.", "Because of the weather, the match is cancelled."],
        ] },
      ],
      traps: [
        ["wegen dem Regen (in a formal letter)", "*wegen* des Regen*s*", "In writing, wegen takes the genitive."],
        ["das Auto des Vater", "das Auto *des* Vater*s*", "Masculine nouns add -s in the genitive."],
        ["die Wohnung des Frau", "die Wohnung *der* Frau", "Feminine genitive: der."],
      ],
    },
  },
];
