import { frame } from "../../grammar-lessons.ts";
import type { GrammarSpec } from "../build.ts";

const study = (slug: string) => `https://studygerman.io/exercises/grammar/${slug}`;

export const GRAMMAR_1: GrammarSpec[] = [
  {
    slug: "tenses/praeteritum", title: "Simple past of all verbs", group: "Tenses", tag: "VF",
    summary: "Tell stories and write reports with regular, irregular and mixed verbs.",
    rule: "Regular verbs add -te to the stem: machen → machte. Irregular verbs change the stem and add no -te: gehen → ging, kommen → kam. Mixed verbs change the stem and add -te: denken → dachte, bringen → brachte. Ich and er/sie/es have the same form without an ending.",
    rows: [
      ["Gestern ___ ich lange im Büro. (arbeiten)", "arbeitete", ["arbeitet", "arbeitete", "gearbeitet"]],
      ["Wir ___ um sieben Uhr am Bahnhof an. (kommen)", "kamen", ["kamen", "kommten", "kamt"]],
      ["Er ___ seiner Mutter Blumen mit. (bringen)", "brachte", ["bringte", "brang", "brachte"]],
      ["Als Kind ___ sie jeden Tag Klavier. (spielen)", "spielte"],
      ["Damals ___ ich nicht, was ich tun sollte. (wissen)", "wusste"],
      ["Der Film ___ um acht Uhr. (beginnen)", "begann"],
      ["Schreiben Sie im Präteritum: Wir fahren mit dem Zug nach Hamburg.", "Wir fuhren mit dem Zug nach Hamburg."],
      ["Schreiben Sie im Präteritum: Sie denkt oft an ihre Kindheit.", "Sie dachte oft an ihre Kindheit."],
      ["Schreiben Sie im Präteritum: Ich finde den Schlüssel nicht.", "Ich fand den Schlüssel nicht."],
    ],
    more: [
      ["easy", "Die Kinder ___ durch den Garten. (laufen)", "liefen", ["laufen", "liefen", "lauften"]],
      ["easy", "Du ___ gestern sehr müde aus. (aussehen)", "sahst", ["sahst", "sahest", "sehtest"]],
      ["medium", "Ihr ___ uns den Weg zum Rathaus. (zeigen)", "zeigtet"],
      ["medium", "Niemand ___ die Antwort. (kennen)", "kannte"],
      ["hard", "Schreiben Sie im Präteritum: Er schreibt einen langen Brief.", "Er schrieb einen langen Brief."],
      ["hard", "Schreiben Sie im Präteritum: Die Gäste bleiben bis Mitternacht.", "Die Gäste blieben bis Mitternacht."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Regular, irregular, mixed", head: ["", "regular: lernen", "irregular: fahren", "mixed: bringen"],
          rows: [["ich", "lern*te*", "fuhr", "brach*te*"], ["du", "lern*test*", "fuhr*st*", "brach*test*"], ["er / sie / es", "lern*te*", "fuhr", "brach*te*"], ["wir", "lern*ten*", "fuhr*en*", "brach*ten*"], ["ihr", "lern*tet*", "fuhr*t*", "brach*tet*"], ["sie / Sie", "lern*ten*", "fuhr*en*", "brach*ten*"]],
          note: "Ich and er/sie/es never take an ending." },
        { kind: "table", title: "Irregular verbs to learn first", head: ["Infinitive", "Präteritum", "Perfekt"],
          rows: [["gehen", "ging", "ist gegangen"], ["kommen", "kam", "ist gekommen"], ["finden", "fand", "hat gefunden"], ["schreiben", "schrieb", "hat geschrieben"], ["denken", "dachte", "hat gedacht"], ["wissen", "wusste", "hat gewusst"]] },
      ],
      points: [
        { title: "Written stories and reports", text: "Books, news and written reports use the Präteritum for the past. In conversation most verbs use the Perfekt, but sein, haben and the modal verbs stay in the Präteritum.", examples: [
          ["Im Sommer *fuhren* wir an die Ostsee.", "In the summer we went to the Baltic Sea."],
          ["Der Zug *kam* mit zwanzig Minuten Verspätung an.", "The train arrived twenty minutes late."],
          ["Am Abend *schrieb* sie ihrer Freundin.", "In the evening she wrote to her friend."],
        ] },
        { title: "Regular verbs: stem + te", text: "Take the stem and add -te plus the ending. Stems ending in -t or -d add -ete: arbeiten → arbeitete.", examples: [
          ["Wir *spielten* jeden Sonntag Fußball.", "We played football every Sunday."],
          ["Er *wartete* eine Stunde auf den Bus.", "He waited an hour for the bus."],
          ["Ich *kaufte* mir ein neues Fahrrad.", "I bought myself a new bike."],
        ] },
        { title: "Mixed verbs change and add -te", text: "A small group changes the vowel and still adds -te: denken, bringen, kennen, nennen, rennen, wissen.", examples: [
          ["Ich *dachte*, du kommst später.", "I thought you were coming later."],
          ["Sie *kannte* niemanden in der Stadt.", "She didn't know anyone in the city."],
        ] },
      ],
      traps: [
        ["Er gingte nach Hause.", "Er *ging* nach Hause.", "Irregular verbs never add -te."],
        ["Ich denkte an dich.", "Ich *dachte* an dich.", "Denken is a mixed verb: dachte."],
        ["Sie fuhrt nach Berlin.", "Sie *fuhr* nach Berlin.", "Er/sie/es has no ending in the Präteritum."],
      ],
    },
  },
  {
    slug: "tenses/past-perfect", title: "Past perfect", group: "Tenses", tag: "VF",
    summary: "Say what had already happened before another past event.",
    rule: "The Plusquamperfekt uses hatte or war plus the past participle: Ich hatte gegessen, sie war gefahren. Verbs that take sein in the Perfekt take war. Use it for the earlier of two past events, often after nachdem.",
    rows: [
      ["Als wir ankamen, ___ der Film schon begonnen.", "hatte", ["hat", "hatte", "war"]],
      ["Als ich anrief, ___ sie schon nach Hause gegangen.", "war", ["hatte", "war", "ist"]],
      ["Nachdem ich gegessen ___, ging ich spazieren.", "hatte", ["habe", "hatte", "war"]],
      ["Wir ___ das Hotel vorher gebucht. (haben, Plusquamperfekt)", "hatten"],
      ["Du ___ zu spät aufgestanden. (sein, Plusquamperfekt)", "warst"],
      ["Er hatte den Schlüssel ___. (vergessen)", "vergessen"],
      ["Schreiben Sie im Plusquamperfekt: Ich verpasse den Bus.", "Ich hatte den Bus verpasst."],
      ["Schreiben Sie im Plusquamperfekt: Die Gäste kommen an.", "Die Gäste waren angekommen."],
      ["Verbinden Sie mit nachdem: Er hatte die Prüfung bestanden. Er feierte mit Freunden.", "Nachdem er die Prüfung bestanden hatte, feierte er mit Freunden."],
    ],
    more: [
      ["easy", "Ihr ___ schon geschlafen, als ich anrief.", "hattet", ["hattet", "wart", "habt"]],
      ["easy", "Der Zug ___ schon abgefahren.", "war", ["hatte", "war", "wurde"]],
      ["medium", "Ich war noch nie in Wien ___. (sein)", "gewesen"],
      ["medium", "Nachdem sie umgezogen ___, suchte sie Arbeit. (sein)", "war"],
      ["hard", "Schreiben Sie im Plusquamperfekt: Wir laufen zehn Kilometer.", "Wir waren zehn Kilometer gelaufen."],
      ["hard", "Verbinden Sie mit nachdem: Sie hatte gefrühstückt. Sie fuhr zur Arbeit.", "Nachdem sie gefrühstückt hatte, fuhr sie zur Arbeit."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Two events in the past", head: ["First: Plusquamperfekt", "Then: Präteritum"],
          rows: [["Ich *hatte* *gefrühstückt*.", "Dann *ging* ich zur Arbeit."], ["Der Zug *war* schon *abgefahren*.", "Wir *nahmen* ein Taxi."], ["Sie *hatte* lange *gespart*.", "Endlich *kaufte* sie ein Auto."]] },
        { kind: "table", title: "Hatte or war", head: ["Person", "haben", "sein"],
          rows: [["ich", "hatte", "war"], ["du", "hattest", "warst"], ["er / sie / es", "hatte", "war"], ["wir", "hatten", "waren"], ["ihr", "hattet", "wart"], ["sie / Sie", "hatten", "waren"]],
          note: "Then add the participle at the end: hatte gelernt, war gefahren." },
      ],
      points: [
        { title: "The earlier past", text: "When you tell a story in the past, the Plusquamperfekt marks what happened before.", examples: [
          ["Als ich ankam, *hatte* das Konzert schon *begonnen*.", "When I arrived, the concert had already started."],
          ["Er war müde, weil er schlecht *geschlafen hatte*.", "He was tired because he had slept badly."],
          ["Wir *waren* noch nie in Prag *gewesen*.", "We had never been to Prague."],
        ] },
        { title: "After nachdem", text: "Nachdem sends the verb to the end. The nachdem clause is one step further in the past than the main clause.", examples: [
          ["*Nachdem* sie die Mail *gelesen hatte*, rief sie mich an.", "After she had read the email, she called me."],
          ["*Nachdem* wir *angekommen waren*, aßen wir etwas.", "After we had arrived, we ate something."],
          ["Er ging ins Bett, *nachdem* er *aufgeräumt hatte*.", "He went to bed after he had tidied up."],
        ] },
      ],
      traps: [
        ["Nachdem ich esse, gehe ich.", "*Nachdem* ich *gegessen habe*, gehe ich.", "Nachdem needs an earlier tense than the main clause."],
        ["Sie hatte nach Hause gegangen.", "Sie *war* nach Hause *gegangen*.", "Verbs of movement take war, as in the Perfekt."],
        ["Nachdem er hatte gegessen, …", "Nachdem er *gegessen hatte*, …", "In the nachdem clause, hatte goes to the very end."],
      ],
    },
  },
  {
    slug: "verbs/lassen", title: "Lassen constructions", group: "Verbs", tag: "VF", source: study("verbs/lassen"),
    summary: "Allowing something or having a service done.",
    rule: "Lassen combines with an infinitive without zu: Ich lasse das Fahrrad reparieren. It can mean allow, leave, or have something done. Forms include du lässt and er lässt.",
    rows: [
      ["Ich lasse mein Fahrrad ___.", "reparieren", ["repariert", "reparieren", "zu reparieren"]],
      ["Er ___ die Tür offen.", "lässt", ["lasst", "lassen", "lässt"]],
      ["Wir lassen die Kinder ___.", "spielen", ["spielen", "gespielt", "zu spielen"]],
      ["Du ___ dir die Haare schneiden. (lassen)", "lässt"],
      ["Ihr ___ das Auto waschen. (lassen)", "lasst"],
      ["Ich lasse den Mantel ___. (reinigen)", "reinigen"],
      ["Ordnen Sie: sie / lässt / die Schuhe / reparieren.", "Sie lässt die Schuhe reparieren."],
      ["Ordnen Sie: wir / lassen / das Fenster / offen.", "Wir lassen das Fenster offen."],
      ["Ordnen Sie: du / lässt / das Fahrrad / hier.", "Du lässt das Fahrrad hier."],
    ],
    more: [
      ["easy", "___ du mich bitte schlafen?", "Lässt", ["Lässt", "Lasst", "Lasse"]],
      ["easy", "Wir ___ das Auto in der Garage.", "lassen", ["lässt", "lassen", "lasst"]],
      ["medium", "Sie lässt sich die Haare ___. (färben)", "färben"],
      ["medium", "Ich ___ meinen Computer reparieren. (lassen)", "lasse"],
      ["hard", "Ordnen Sie: er / lässt / den Hund / im Garten / spielen.", "Er lässt den Hund im Garten spielen."],
      ["hard", "Ordnen Sie: ich / lasse / mir / die Haare / schneiden.", "Ich lasse mir die Haare schneiden."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Lassen in the present", head: ["Person", "lassen"], rows: [["ich", "lasse"], ["du", "l*ä*sst"], ["er / sie / es", "l*ä*sst"], ["wir", "lassen"], ["ihr", "lasst"], ["sie / Sie", "lassen"]] },
        frame("Lassen + infinitive", [
          ["Ich", "*lasse*", "mein Auto", "*reparieren*."],
          ["Sie", "*lässt*", "die Kinder im Garten", "*spielen*."],
          ["Wir", "*lassen*", "uns die Pizza", "*liefern*."],
        ]),
      ],
      points: [
        { title: "Have something done", text: "Someone else does the job for you. Lassen in position 2, the infinitive at the end, no zu.", examples: [
          ["Ich *lasse* meine Haare *schneiden*.", "I'm getting my hair cut."],
          ["Wir *lassen* das Auto *waschen*.", "We're having the car washed."],
          ["Er *lässt* die Heizung *reparieren*.", "He's having the heating repaired."],
        ] },
        { title: "Allow or let", text: "Lassen can also mean allow.", examples: [
          ["Meine Eltern *lassen* mich lange *schlafen*.", "My parents let me sleep late."],
          ["*Lass* mich *helfen*!", "Let me help!"],
        ] },
        { title: "Leave something", text: "Without an infinitive, lassen means leave.", examples: [
          ["Ich *lasse* den Schirm im Auto.", "I'll leave the umbrella in the car."],
          ["*Lass* das Licht an.", "Leave the light on."],
        ] },
      ],
      traps: [
        ["Ich lasse das Auto zu reparieren.", "Ich *lasse* das Auto *reparieren*.", "No zu after lassen."],
        ["Er lasst mich schlafen.", "Er *lässt* mich schlafen.", "Du lässt and er lässt have an umlaut."],
      ],
    },
  },
  {
    slug: "verbs/zu-infinitive", title: "Infinitive with zu", group: "Verbs", tag: "VP",
    summary: "Plans, wishes and opinions with zu + infinitive.",
    rule: "After many verbs and phrases such as vorhaben, versuchen, vergessen, Lust haben and es ist wichtig, the second verb goes to the end with zu: Ich versuche, pünktlich zu sein. Separable verbs put zu in the middle: anzurufen. Modal verbs never take zu.",
    rows: [
      ["Ich habe keine Lust, heute ___.", "zu kochen", ["kochen", "zu kochen", "gekocht"]],
      ["Vergiss nicht, mich ___!", "anzurufen", ["zu anrufen", "anrufen", "anzurufen"]],
      ["Ich muss heute länger ___.", "arbeiten", ["arbeiten", "zu arbeiten", "gearbeitet"]],
      ["Es ist wichtig, genug Wasser ___. (trinken)", "zu trinken"],
      ["Sie versucht, früher ___. (aufstehen)", "aufzustehen"],
      ["Wir haben vor, im Sommer nach Spanien ___. (fahren)", "zu fahren"],
      ["Verbinden Sie mit zu: Ich habe keine Zeit. Ich lese die Zeitung.", "Ich habe keine Zeit, die Zeitung zu lesen."],
      ["Verbinden Sie mit zu: Er hat vergessen. Er kauft Milch ein.", "Er hat vergessen, Milch einzukaufen."],
      ["Verbinden Sie mit zu: Es ist schön. Ich sehe dich wieder.", "Es ist schön, dich wiederzusehen."],
    ],
    more: [
      ["easy", "Hast du Zeit, mir ___?", "zu helfen", ["helfen", "zu helfen", "geholfen"]],
      ["easy", "Er hofft, die Stelle ___.", "zu bekommen", ["zu bekommen", "bekommen", "bekommt"]],
      ["medium", "Ich beginne, Spanisch ___. (lernen)", "zu lernen"],
      ["medium", "Es macht Spaß, mit dir ___. (einkaufen)", "einzukaufen"],
      ["hard", "Verbinden Sie mit zu: Sie plant. Sie macht eine Weiterbildung.", "Sie plant, eine Weiterbildung zu machen."],
      ["hard", "Verbinden Sie mit zu: Wir haben Angst. Wir kommen zu spät.", "Wir haben Angst, zu spät zu kommen."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Where zu goes", head: ["Verb", "With zu", "Example"],
          rows: [["lesen", "zu lesen", "Ich habe keine Zeit *zu lesen*."], ["anrufen", "an*zu*rufen", "Vergiss nicht, mich an*zu*rufen."], ["aufstehen", "auf*zu*stehen", "Es ist schwer, früh auf*zu*stehen."], ["können", "no zu", "Ich *kann* heute nicht *kommen*."]],
          note: "Separable verbs: zu goes between the prefix and the verb, written as one word." },
        { kind: "table", title: "Common starters", head: ["German", "English"],
          rows: [["Ich habe vor, …", "I'm planning to …"], ["Ich versuche, …", "I'm trying to …"], ["Ich habe keine Lust, …", "I don't feel like …"], ["Es ist wichtig, …", "It is important to …"], ["Hast du Zeit, …?", "Do you have time to …?"]] },
      ],
      points: [
        { title: "Zu + infinitive at the end", text: "The main clause comes first, then a comma, then the rest with zu + infinitive at the very end.", examples: [
          ["Ich habe vor, nächstes Jahr *umzuziehen*.", "I'm planning to move next year."],
          ["Es ist nicht leicht, eine Wohnung *zu finden*.", "It isn't easy to find a flat."],
          ["Wir haben vergessen, die Fenster *zu schließen*.", "We forgot to close the windows."],
        ] },
        { title: "No zu after modal verbs", text: "Können, müssen, wollen, dürfen, sollen and möchten take a plain infinitive. So do lassen, gehen and bleiben.", examples: [
          ["Ich *möchte* morgen früher *gehen*.", "I'd like to leave earlier tomorrow."],
          ["Wir *müssen* noch *einkaufen*.", "We still have to do the shopping."],
          ["Er *lässt* sein Auto *reparieren*.", "He's having his car repaired."],
        ] },
      ],
      traps: [
        ["Ich versuche, pünktlich sein.", "Ich versuche, pünktlich *zu sein*.", "After versuchen you need zu."],
        ["Vergiss nicht, zu anrufen.", "Vergiss nicht, *anzurufen*.", "Separable verbs: zu goes inside, written as one word."],
        ["Ich kann gut zu schwimmen.", "Ich *kann* gut *schwimmen*.", "Modal verbs never take zu."],
      ],
    },
  },
  {
    slug: "verbs/da-wo-words", title: "Da- and wo- words", group: "Verbs", tag: "PR",
    summary: "Ask and talk about things after warten auf, sich freuen über and similar verbs.",
    rule: "Many verbs have a fixed preposition: warten auf, sich freuen über, sich interessieren für. For things, ask with wo- + preposition and refer back with da- + preposition: Worauf wartest du? Ich warte darauf. Add -r- before a vowel. For people, keep the preposition and use a pronoun: Auf wen wartest du? Auf ihn.",
    rows: [
      ["___ wartest du? – Auf den Bus.", "Worauf", ["Woauf", "Worauf", "Wofür"]],
      ["Ich freue mich ___, dass du kommst.", "darüber", ["darüber", "daüber", "worüber"]],
      ["___ wen denkst du? – An meine Schwester.", "An", ["Woran", "Daran", "An"]],
      ["___ interessierst du dich? – Für Politik. (Fragewort)", "Wofür"],
      ["Erinnerst du dich an den Urlaub? – Ja, ich erinnere mich gern ___.", "daran"],
      ["___ ärgerst du dich? – Über den Lärm. (Fragewort)", "Worüber"],
      ["Fragen Sie nach dem Teil mit Präposition: Ich träume von einem Haus am Meer.", "Wovon träumst du?|Wovon träumen Sie?"],
      ["Antworten Sie mit da-: Hast du an die Tickets gedacht? (Ja, ...)", "Ja, ich habe daran gedacht."],
      ["Fragen Sie nach der Person: Sie spricht mit ihrem Chef.", "Mit wem spricht sie?"],
    ],
    more: [
      ["easy", "Wir sprechen gerade ___ das neue Projekt.", "über", ["über", "darüber", "worüber"]],
      ["easy", "___ hast du Angst? – Vor der Prüfung.", "Wovor", ["Wovor", "Wofür", "Davor"]],
      ["medium", "Ich kümmere mich ___. (um die Blumen; da-Wort)", "darum"],
      ["medium", "___ fährst du zur Arbeit? – Mit dem Fahrrad. (Fragewort)", "Womit"],
      ["hard", "Antworten Sie mit da-: Freust du dich auf die Ferien? (Ja, ...)", "Ja, ich freue mich darauf."],
      ["hard", "Fragen Sie nach dem Teil mit Präposition: Er hat lange auf eine Antwort gewartet.", "Worauf hat er lange gewartet?"],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Thing or person?", head: ["", "Thing", "Person"],
          rows: [["Question", "*Worauf* wartest du?", "Auf *wen* wartest du?"], ["Answer", "Ich warte *darauf*.", "Ich warte auf *ihn*."], ["Question", "*Womit* fährst du?", "Mit *wem* fährst du?"], ["Answer", "Ich fahre *damit*.", "Ich fahre mit *ihr*."]] },
        { kind: "table", title: "Verbs with a fixed preposition", head: ["Verb", "Question", "Answer"],
          rows: [["warten auf", "worauf?", "darauf"], ["sich freuen über", "worüber?", "darüber"], ["sich interessieren für", "wofür?", "dafür"], ["denken an", "woran?", "daran"], ["träumen von", "wovon?", "davon"], ["sich kümmern um", "worum?", "darum"]],
          note: "Before a vowel add -r-: dar-auf, wor-an." },
      ],
      points: [
        { title: "Learn the verb with its preposition", text: "The preposition belongs to the verb and decides the case. Learn them as a pair: warten auf + accusative, träumen von + dative.", examples: [
          ["Ich warte auf {A:den} Anruf.", "I'm waiting for the call."],
          ["Sie träumt von {D:einer} Reise nach Japan.", "She dreams of a trip to Japan."],
          ["Wir freuen uns über {A:das} Geschenk.", "We're pleased about the present."],
        ] },
        { title: "Things: wo- and da-", text: "For a thing or an idea, ask with wo- and answer with da-. A da- word can also point forward to a dass clause.", examples: [
          ["*Wofür* interessierst du dich?", "What are you interested in?"],
          ["Ich interessiere mich *dafür*.", "I'm interested in it."],
          ["Ich freue mich *darauf*, dass du kommst.", "I'm looking forward to you coming."],
        ] },
        { title: "People: preposition + pronoun", text: "For people, keep the preposition and use wen, wem or a pronoun.", examples: [
          ["*An wen* denkst du?", "Who are you thinking of?"],
          ["Ich denke *an dich*.", "I'm thinking of you."],
        ] },
      ],
      traps: [
        ["Ich warte dafür.", "Ich warte *darauf*.", "Warten goes with auf, so the da- word is darauf."],
        ["Woauf freust du dich?", "*Worauf* freust du dich?", "Before a vowel add -r-: worauf."],
        ["Worüber sprichst du? – Über meinen Bruder.", "*Über wen* sprichst du? – Über meinen Bruder.", "For people use über wen, not worüber."],
      ],
    },
  },
  {
    slug: "konjunktiv/present", title: "Wishes and unreal situations", group: "Konjunktiv II", tag: "VF",
    summary: "Talk about wishes, unreal conditions and polite requests with wäre, hätte and würde.",
    rule: "Konjunktiv II expresses what is not real. Use wäre, hätte and the modal forms könnte, müsste and dürfte directly. Most other verbs use würde + infinitive: Ich würde gern reisen. Unreal conditions start with wenn and use Konjunktiv II in both clauses: Wenn ich Zeit hätte, würde ich kommen.",
    rows: [
      ["Wenn ich mehr Geld ___, würde ich reisen.", "hätte", ["habe", "hätte", "hatte"]],
      ["Es ___ schön, wenn du mitkommen würdest.", "wäre", ["war", "ist", "wäre"]],
      ["An deiner Stelle ___ ich den Arzt anrufen.", "würde", ["wurde", "würde", "werde"]],
      ["Wenn ich du ___, würde ich die Stelle nehmen. (sein)", "wäre"],
      ["Ich ___ gern am Meer wohnen. (werden, Konjunktiv II)", "würde"],
      ["Wenn wir ein Auto ___, könnten wir aufs Land fahren. (haben)", "hätten"],
      ["Schreiben Sie einen Wunsch: Ich habe keine Zeit. (Wenn ich doch ...)", "Wenn ich doch Zeit hätte!|Wenn ich doch nur Zeit hätte!"],
      ["Schreiben Sie irreal: Ich bin nicht reich. Ich kaufe kein Haus.", "Wenn ich reich wäre, würde ich ein Haus kaufen.|Wenn ich reich wäre, kaufte ich ein Haus."],
      ["Schreiben Sie irreal: Ich habe kein Auto. Ich fahre nicht zur Arbeit.", "Wenn ich ein Auto hätte, würde ich zur Arbeit fahren.|Wenn ich ein Auto hätte, führe ich zur Arbeit."],
    ],
    more: [
      ["easy", "Ich wünschte, ich ___ mehr Zeit.", "hätte", ["hätte", "habe", "würde"]],
      ["easy", "___ du mir bitte das Salz geben? (höflich, Konjunktiv II)", "Könntest", ["Kannst", "Könntest", "Konntest"]],
      ["medium", "Wenn sie hier ___, wäre alles leichter. (sein)", "wäre"],
      ["medium", "Wir ___ gern früher kommen, aber der Zug hat Verspätung. (werden, Konjunktiv II)", "würden"],
      ["hard", "Schreiben Sie irreal: Er spricht kein Deutsch. Er versteht die Nachrichten nicht.", "Wenn er Deutsch sprechen würde, würde er die Nachrichten verstehen.|Wenn er Deutsch spräche, würde er die Nachrichten verstehen."],
      ["hard", "Schreiben Sie irreal: Es ist kalt. Wir sitzen nicht im Garten.", "Wenn es nicht kalt wäre, würden wir im Garten sitzen.|Wenn es nicht so kalt wäre, würden wir im Garten sitzen."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Real or unreal?", head: ["Real", "Unreal: Konjunktiv II"],
          rows: [["Ich *habe* keine Zeit.", "Wenn ich doch Zeit *hätte*!"], ["Ich *bin* krank.", "Wenn ich gesund *wäre*, *würde* ich mitkommen."], ["Ich *kann* heute nicht.", "Ich *könnte* morgen kommen."]] },
        { kind: "table", title: "Forms you need", head: ["", "sein", "haben", "werden", "können"],
          rows: [["ich", "wäre", "hätte", "würde", "könnte"], ["du", "wärst", "hättest", "würdest", "könntest"], ["er / sie / es", "wäre", "hätte", "würde", "könnte"], ["wir", "wären", "hätten", "würden", "könnten"], ["ihr", "wärt", "hättet", "würdet", "könntet"], ["sie / Sie", "wären", "hätten", "würden", "könnten"]] },
      ],
      points: [
        { title: "Wishes", text: "Wenn … doch and ich wünschte make a wish about something that is not true now.", examples: [
          ["Wenn ich doch mehr Zeit *hätte*!", "If only I had more time!"],
          ["Ich wünschte, du *wärst* hier.", "I wish you were here."],
          ["Ich *würde* gern Gitarre spielen.", "I'd like to play the guitar."],
        ] },
        { title: "Unreal conditions", text: "Both clauses use Konjunktiv II. The wenn clause has its verb at the end, and the main clause then starts with its verb.", examples: [
          ["Wenn ich du *wäre*, *würde* ich das Angebot annehmen.", "If I were you, I'd take the offer."],
          ["Wenn wir einen Garten *hätten*, *könnten* wir Gemüse pflanzen.", "If we had a garden, we could plant vegetables."],
          ["Wenn es nicht so teuer *wäre*, *würden* wir öfter essen gehen.", "If it weren't so expensive, we'd eat out more often."],
        ] },
        { title: "Würde + infinitive for most verbs", text: "Apart from sein, haben and the modal verbs, use würde plus an infinitive at the end.", examples: [
          ["Ich *würde* gern in Hamburg *wohnen*.", "I'd like to live in Hamburg."],
          ["*Würdest* du mir *helfen*?", "Would you help me?"],
        ] },
      ],
      traps: [
        ["Wenn ich Zeit habe, würde ich kommen.", "Wenn ich Zeit *hätte*, *würde* ich kommen.", "Unreal: both clauses in Konjunktiv II."],
        ["Wenn ich reich sein würde …", "Wenn ich reich *wäre* …", "Sein uses wäre, not würde sein."],
        ["Ich wurde gern reisen.", "Ich *würde* gern reisen.", "Wurde is the past of werden. Konjunktiv II has the umlaut: würde."],
      ],
    },
  },
  {
    slug: "konjunktiv/past", title: "Missed chances in the past", group: "Konjunktiv II", tag: "VF",
    summary: "Talk about missed chances and regrets with hätte or wäre + participle.",
    rule: "For the past, Konjunktiv II uses hätte or wäre plus the past participle: Ich hätte dich angerufen. Verbs that take sein in the Perfekt take wäre: Wir wären gekommen. With a second verb, use hätte + infinitive + modal infinitive: Ich hätte früher gehen sollen.",
    rows: [
      ["Ich ___ dir geholfen, aber ich war nicht da.", "hätte", ["hätte", "wäre", "habe"]],
      ["Wir ___ gern gekommen, aber wir waren krank.", "wären", ["hätten", "wären", "würden"]],
      ["Du hättest mich ___ sollen.", "fragen", ["gefragt", "fragen", "fragst"]],
      ["Wenn ich das gewusst ___, wäre ich früher gekommen. (haben)", "hätte"],
      ["Sie ___ den Zug fast verpasst. (haben, Konjunktiv II)", "hätte"],
      ["Ohne dich wäre ich nie nach Berlin ___. (ziehen)", "gezogen"],
      ["Schreiben Sie in der Vergangenheit: Ich würde dich besuchen.", "Ich hätte dich besucht."],
      ["Schreiben Sie in der Vergangenheit: Wir würden mitfahren.", "Wir wären mitgefahren."],
      ["Schreiben Sie irreal: Ich habe den Wecker nicht gehört. Ich bin zu spät gekommen.", "Wenn ich den Wecker gehört hätte, wäre ich nicht zu spät gekommen.|Wenn ich den Wecker gehört hätte, wäre ich pünktlich gekommen."],
    ],
    more: [
      ["easy", "Er ___ fast den Schlüssel vergessen.", "hätte", ["hätte", "wäre", "würde"]],
      ["easy", "Ihr hättet früher ___ müssen.", "anrufen", ["angerufen", "anrufen", "anzurufen"]],
      ["medium", "Ich ___ fast eingeschlafen. (sein, Konjunktiv II)", "wäre"],
      ["medium", "Wenn du gefragt ___, hätte ich es dir erklärt. (haben)", "hättest"],
      ["hard", "Schreiben Sie in der Vergangenheit: Sie würde die Stelle nehmen.", "Sie hätte die Stelle genommen."],
      ["hard", "Schreiben Sie in der Vergangenheit: Wir könnten länger bleiben.", "Wir hätten länger bleiben können."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Now or in the past?", head: ["Unreal now", "Unreal in the past"],
          rows: [["Ich *würde* dich *anrufen*.", "Ich *hätte* dich *angerufen*."], ["Wir *würden* *kommen*.", "Wir *wären* *gekommen*."], ["Er *könnte* *helfen*.", "Er *hätte* *helfen können*."]] },
        { kind: "table", title: "From Perfekt to Konjunktiv II", head: ["Perfekt", "Konjunktiv II past"],
          rows: [["Ich *habe* gewartet.", "Ich *hätte* gewartet."], ["Sie *ist* gefahren.", "Sie *wäre* gefahren."], ["Wir *sind* geblieben.", "Wir *wären* geblieben."]],
          note: "Take the Perfekt and change habe or ist into hätte or wäre." },
      ],
      points: [
        { title: "Missed chances", text: "Talk about things that could have happened but did not.", examples: [
          ["Ich *hätte* dich gern *besucht*.", "I would have liked to visit you."],
          ["Wir *wären* fast zu spät *gekommen*.", "We nearly arrived too late."],
          ["Ohne Navi *hätten* wir den Weg nie *gefunden*.", "Without the satnav we would never have found the way."],
        ] },
        { title: "Regret and criticism", text: "Hätte + infinitive + sollen or müssen says what would have been better.", examples: [
          ["Ich *hätte* früher *aufstehen sollen*.", "I should have got up earlier."],
          ["Du *hättest* mich *anrufen müssen*.", "You should have called me."],
          ["Wenn ich das *gewusst hätte*, *wäre* ich *gekommen*.", "If I had known, I would have come."],
        ] },
      ],
      traps: [
        ["Ich würde dich angerufen haben.", "Ich *hätte* dich *angerufen*.", "In everyday German use hätte + participle."],
        ["Wir hätten gekommen.", "Wir *wären* *gekommen*.", "Kommen takes sein, so use wäre."],
        ["Du hättest mich anrufen gesollt.", "Du *hättest* mich *anrufen sollen*.", "With a second verb the modal stays an infinitive: sollen."],
      ],
    },
  },
];
