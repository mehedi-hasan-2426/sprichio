import { frame } from "../../grammar-lessons.ts";
import type { GrammarSpec } from "../build.ts";

export const GRAMMAR_3: GrammarSpec[] = [
  {
    slug: "clauses/two-part-connectors", title: "Two-part connectors", group: "Clauses", tag: "VP",
    summary: "Link ideas with weder … noch, sowohl … als auch, je … desto and others.",
    rule: "Two-part connectors come as fixed pairs: sowohl … als auch (both … and), weder … noch (neither … nor), entweder … oder (either … or), nicht nur …, sondern auch (not only … but also), zwar …, aber (it is true that … but), je …, desto (the … the). After je the verb goes to the end; after desto + comparative the verb comes next.",
    rows: [
      ["Ich mag weder Kaffee ___ Tee.", "noch", ["oder", "noch", "und"]],
      ["Sie spricht sowohl Deutsch ___ Polnisch.", "als auch", ["als auch", "noch", "oder"]],
      ["Wir fahren ___ mit dem Bus oder mit dem Rad.", "entweder", ["weder", "sowohl", "entweder"]],
      ["Das Hotel war nicht nur teuer, ___ auch laut.", "sondern"],
      ["Die Wohnung ist ___ klein, aber sehr hell.", "zwar"],
      ["Er hat ___ angerufen noch geschrieben.", "weder"],
      ["Verbinden Sie mit weder … noch: Ich habe keine Zeit. Ich habe keine Lust.", "Ich habe weder Zeit noch Lust.|Ich habe weder Lust noch Zeit."],
      ["Verbinden Sie mit nicht nur …, sondern auch: Sie kocht gut. Sie kocht schnell.", "Sie kocht nicht nur gut, sondern auch schnell.|Sie kocht nicht nur schnell, sondern auch gut."],
      ["Verbinden Sie mit je …, desto: Ich übe viel. Ich werde sicher. (mehr, sicherer)", "Je mehr ich übe, desto sicherer werde ich."],
    ],
    more: [
      ["easy", "___ länger ich warte, desto nervöser werde ich.", "Je", ["So", "Je", "Als"]],
      ["easy", "Der Film war zwar lang, ___ spannend.", "aber", ["noch", "oder", "aber"]],
      ["medium", "Je mehr man liest, ___ besser versteht man.", "desto|umso"],
      ["medium", "Nicht nur die Kinder, sondern ___ die Eltern hatten Spaß.", "auch"],
      ["hard", "Verbinden Sie mit sowohl … als auch: Wir besuchen Köln. Wir besuchen Bonn.", "Wir besuchen sowohl Köln als auch Bonn.|Wir besuchen sowohl Bonn als auch Köln."],
      ["hard", "Verbinden Sie mit zwar …, aber: Das Fahrrad ist alt. Es fährt gut.", "Das Fahrrad ist zwar alt, aber es fährt gut.|Das Fahrrad ist zwar alt, fährt aber gut."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "Six pairs to learn", head: ["Connector", "Meaning", "Example"],
          rows: [["sowohl … als auch", "both … and", "*sowohl* heute *als auch* morgen"], ["weder … noch", "neither … nor", "*weder* Zeit *noch* Geld"], ["entweder … oder", "either … or", "*entweder* Bus *oder* Bahn"], ["nicht nur …, sondern auch", "not only … but also", "*nicht nur* schön, *sondern auch* günstig"], ["zwar …, aber", "it's true … but", "*zwar* alt, *aber* gut"], ["je …, desto", "the … the", "*je* mehr, *desto* besser"]] },
        frame("The desto clause", [["Desto besser", "*verstehe*", "ich", "die Leute."], ["Desto müder", "*bin*", "ich", "am Abend."]]),
      ],
      points: [
        { title: "Both, neither, either", text: "These pairs link words of the same kind: two nouns, two adjectives or two verbs. Weder … noch is already negative, so leave out nicht and kein.", examples: [
          ["Sie hat *sowohl* einen Hund *als auch* eine Katze.", "She has both a dog and a cat."],
          ["Ich habe *weder* Hunger *noch* Durst.", "I'm neither hungry nor thirsty."],
          ["Wir treffen uns *entweder* am Freitag *oder* am Samstag.", "We'll meet either on Friday or on Saturday."],
        ] },
        { title: "Adding and limiting", text: "Nicht nur …, sondern auch adds something stronger. Zwar …, aber accepts one point and then limits it. Both are useful when you write your opinion.", examples: [
          ["Der Kurs ist *nicht nur* interessant, *sondern auch* kostenlos.", "The course is not only interesting but also free."],
          ["Das Handy ist *zwar* teuer, *aber* es hält lange.", "The phone is expensive, but it lasts a long time."],
        ] },
        { title: "Je …, desto", text: "Both parts need a comparative. The je clause is a subordinate clause with the verb at the end. In the desto clause the verb follows the comparative.", examples: [
          ["*Je* öfter du *sprichst*, *desto* leichter *wird* es.", "The more often you speak, the easier it gets."],
          ["*Je* später es *wird*, *desto* müder *bin* ich.", "The later it gets, the more tired I am."],
        ] },
      ],
      traps: [
        ["Ich habe weder keine Zeit noch keine Lust.", "Ich habe *weder* Zeit *noch* Lust.", "Weder … noch is already negative."],
        ["Er ist nicht nur nett, aber auch klug.", "Er ist *nicht nur* nett, *sondern auch* klug.", "Nicht nur always goes with sondern auch."],
        ["Je mehr ich lerne, desto ich verstehe besser.", "Je mehr ich lerne, *desto besser* *verstehe* ich.", "After desto comes the comparative, then the verb."],
      ],
    },
  },
  {
    slug: "clauses/indirect-questions", title: "Indirect questions", group: "Clauses", tag: "VP",
    summary: "Ask politely and report questions with ob, wann, wo, wie and others.",
    rule: "An indirect question starts with a phrase such as Könnten Sie mir sagen or Ich weiß nicht. The question word stays and the verb goes to the end: Wo ist die Post? → Könnten Sie mir sagen, wo die Post ist? A yes/no question starts with ob: Kommt er? → Ich weiß nicht, ob er kommt.",
    rows: [
      ["Könnten Sie mir sagen, ___ der Kurs beginnt? – Um neun Uhr.", "wann", ["wann", "wo", "ob"]],
      ["Ich weiß nicht, ___ sie morgen kommt. Vielleicht ja, vielleicht nein.", "ob", ["dass", "ob", "wenn"]],
      ["Wissen Sie, wo ___?", "der Bahnhof ist", ["ist der Bahnhof", "der Bahnhof ist", "der ist Bahnhof"]],
      ["Darf ich fragen, wie viel das ___? (kosten)", "kostet"],
      ["Ich möchte wissen, ___ das Museum heute geöffnet ist. Ja oder nein?", "ob"],
      ["Er fragt, ___ ich komme. – Aus Syrien.", "woher"],
      ["Fragen Sie indirekt. Beginnen Sie mit können Sie mir sagen: Wo ist die Toilette?", "Können Sie mir sagen, wo die Toilette ist?"],
      ["Fragen Sie indirekt. Beginnen Sie mit wissen Sie: Hat die Apotheke geöffnet?", "Wissen Sie, ob die Apotheke geöffnet hat?"],
      ["Schreiben Sie weiter. Beginnen Sie mit ich weiß nicht: Wann kommt der Zug an?", "Ich weiß nicht, wann der Zug ankommt."],
    ],
    more: [
      ["easy", "Ich habe vergessen, ___ er heißt.", "wie", ["was", "wie", "ob"]],
      ["easy", "Sie fragt, ob ich Zeit ___.", "habe", ["habe", "haben", "zu haben"]],
      ["medium", "Können Sie mir erklären, wie der Automat ___? (funktionieren)", "funktioniert"],
      ["medium", "Weißt du, mit ___ sie telefoniert? – Mit ihrem Bruder.", "wem"],
      ["hard", "Fragen Sie indirekt. Beginnen Sie mit könnten Sie mir sagen: Wie lange dauert die Prüfung?", "Könnten Sie mir sagen, wie lange die Prüfung dauert?"],
      ["hard", "Schreiben Sie weiter. Beginnen Sie mit sie fragt: Kann ich mitkommen? (sie)", "Sie fragt, ob sie mitkommen kann."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "From direct to indirect", head: ["Direct", "Indirect"],
          rows: [["Wo *ist* die Kasse?", "Wissen Sie, *wo* die Kasse *ist*?"], ["Wann *fährt* der Bus *ab*?", "Ich weiß nicht, *wann* der Bus *abfährt*."], ["*Hat* er Zeit?", "Ich frage ihn, *ob* er Zeit *hat*."]],
          note: "End with a question mark only if the first part is a question." },
        { kind: "steps", title: "Which word starts it?", steps: [["Is there a question word?", "Keep it.", "Wann beginnt es? → …, wann es beginnt"], ["Can you answer with ja or nein?", "Use ob.", "Kommst du? → …, ob du kommst"]] },
      ],
      points: [
        { title: "A polite way to ask", text: "On the phone, at an office or in a formal e-mail an indirect question sounds friendlier than a direct one.", examples: [
          ["*Könnten* Sie mir bitte *sagen*, wie hoch die Gebühr *ist*?", "Could you please tell me how much the fee is?"],
          ["*Wissen* Sie, wo ich mich anmelden *kann*?", "Do you know where I can register?"],
          ["Ich *möchte wissen*, ob der Kurs noch freie Plätze *hat*.", "I'd like to know whether the course still has places."],
        ] },
        { title: "Ob for yes or no", text: "Ob means whether. Do not mix it up with wenn, which means when or if in a condition.", examples: [
          ["Ich weiß nicht, *ob* er kommt.", "I don't know whether he's coming."],
          ["Sie fragt, *ob* der Termin noch frei *ist*.", "She asks whether the appointment is still free."],
          ["*Wenn* er kommt, essen wir zusammen.", "If he comes, we'll eat together."],
        ] },
      ],
      traps: [
        ["Können Sie mir sagen, wo ist die Post?", "Können Sie mir sagen, wo die Post *ist*?", "In an indirect question the verb goes to the end."],
        ["Ich weiß nicht, wenn er Zeit hat.", "Ich weiß nicht, *ob* er Zeit hat.", "Whether is ob."],
        ["Ich möchte wissen, wann fährt der Zug ab.", "Ich möchte wissen, wann der Zug *abfährt*.", "Separable verbs join up again at the end."],
      ],
    },
  },
  {
    slug: "adjectives/more-endings", title: "Adjective endings: dative, genitive, no article", group: "Adjectives", tag: "KA",
    summary: "Finish the ending system so you can describe things precisely in writing.",
    rule: "In the dative and genitive after an article, the adjective ends in -en: mit dem neuen Auto, wegen des schlechten Wetters. Without an article the adjective takes the ending of der, die, das: kaltes Wasser, frische Milch, mit gutem Brot.",
    rows: [
      ["Ich fahre mit dem ___ Zug.", "nächsten", ["nächste", "nächsten", "nächster"]],
      ["Wir wohnen in einer ___ Straße.", "ruhigen", ["ruhige", "ruhiger", "ruhigen"]],
      ["___ Wasser löscht den Durst am besten.", "Kaltes", ["Kaltes", "Kalte", "Kalten"]],
      ["Trotz des ___ Wetters gehen wir raus. (schlecht)", "schlechten"],
      ["Zum Frühstück esse ich gern ___ Brot. (frisch)", "frisches"],
      ["Sie kommt mit ihren ___ Kindern. (klein)", "kleinen"],
      ["Schreiben Sie mit Adjektiv: Ich trinke Tee mit Milch. (warm, vor Milch)", "Ich trinke Tee mit warmer Milch."],
      ["Schreiben Sie mit Adjektiv: Er arbeitet in einem Büro. (groß)", "Er arbeitet in einem großen Büro."],
      ["Schreiben Sie mit Adjektiv: Wegen des Verkehrs kam ich zu spät. (stark)", "Wegen des starken Verkehrs kam ich zu spät."],
    ],
    more: [
      ["easy", "Ich helfe meiner ___ Nachbarin.", "alten", ["alte", "alten", "alter"]],
      ["easy", "Das Geschäft verkauft ___ Möbel.", "gebrauchte", ["gebrauchte", "gebrauchten", "gebrauchter"]],
      ["medium", "Suche Zimmer mit ___ Balkon. (groß)", "großem"],
      ["medium", "Das ist das Auto meines ___ Bruders. (jung, Komparativ)", "jüngeren"],
      ["hard", "Schreiben Sie mit Adjektiv: Bei Regen bleibe ich zu Hause. (stark)", "Bei starkem Regen bleibe ich zu Hause."],
      ["hard", "Schreiben Sie mit Adjektiv: Wir suchen Mitarbeiter. (zuverlässig, Plural)", "Wir suchen zuverlässige Mitarbeiter."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "After an article: dative and genitive", head: ["", "Masculine", "Feminine", "Neuter", "Plural"],
          rows: [["Dative", "dem neu*en* Job", "der neu*en* Stelle", "dem neu*en* Büro", "den neu*en* Kollegen"], ["Genitive", "des neu*en* Jobs", "der neu*en* Stelle", "des neu*en* Büros", "der neu*en* Kollegen"]],
          note: "Always -en, also after einem, einer, meinem and keinen." },
        { kind: "table", title: "Without an article", head: ["", "Masculine", "Feminine", "Neuter", "Plural"],
          rows: [["Nominative", "stark*er* Kaffee", "frisch*e* Milch", "kalt*es* Wasser", "neu*e* Schuhe"], ["Accusative", "stark*en* Kaffee", "frisch*e* Milch", "kalt*es* Wasser", "neu*e* Schuhe"], ["Dative", "stark*em* Kaffee", "frisch*er* Milch", "kalt*em* Wasser", "neu*en* Schuhen"]],
          note: "Compare der, die, das, dem, den: the last letters are the same." },
      ],
      points: [
        { title: "Dative and genitive are easy", text: "After any article the ending is -en for every gender. If you see mit, bei, von, zu, trotz or wegen plus an article, write -en.", examples: [
          ["Er wohnt bei seinen *alten* Eltern.", "He lives with his elderly parents."],
          ["Sie kam mit einem *großen* Koffer an.", "She arrived with a big suitcase."],
          ["Wegen einer *wichtigen* Prüfung kann ich nicht kommen.", "Because of an important exam I can't come."],
        ] },
        { title: "No article: the adjective does the work", text: "Adverts, menus and general statements often leave out the article. Then the adjective shows the case and gender.", examples: [
          ["*Schöne* Wohnung mit *großem* Balkon zu vermieten.", "Nice flat with a big balcony to let."],
          ["Ich mag *starken* Kaffee.", "I like strong coffee."],
          ["Bei *schönem* Wetter essen wir draußen.", "In nice weather we eat outside."],
        ] },
      ],
      traps: [
        ["mit einem neue Auto", "mit einem *neuen* Auto", "Dative after an article: always -en."],
        ["bei schlechten Wetter", "bei *schlechtem* Wetter", "No article: the adjective takes -em, like dem."],
        ["Ich esse gern frische Brot.", "Ich esse gern *frisches* Brot.", "das Brot, so without an article: frisches."],
      ],
    },
  },
  {
    slug: "cases/n-declension", title: "Nouns that change: the n-declension", group: "Cases", tag: "KA",
    summary: "Add -n or -en to nouns such as Kollege, Kunde and Student.",
    rule: "Some masculine nouns add -n or -en in every case except the nominative singular: der Kollege, but den Kollegen, dem Kollegen, des Kollegen. They are mostly people and animals: Kunde, Junge, Nachbar, Herr, Student, Polizist, Mensch, Name. Herr takes -n in the singular and -en in the plural.",
    rows: [
      ["Ich frage meinen ___.", "Kollegen", ["Kollege", "Kollegen", "Kolleges"]],
      ["Der ___ wartet schon.", "Kunde", ["Kunde", "Kunden", "Kundes"]],
      ["Kennen Sie ___ Weber?", "Herrn", ["Herr", "Herrn", "Herren"]],
      ["Ich habe mit dem ___ gesprochen. (der Student)", "Studenten"],
      ["Wir helfen unserem ___ im Garten. (der Nachbar)", "Nachbarn"],
      ["Sie hat einen ___ angerufen. (der Polizist)", "Polizisten"],
      ["Schreiben Sie den ganzen Satz: Ich danke … (der Kollege)", "Ich danke dem Kollegen."],
      ["Schreiben Sie den ganzen Satz: Die Lehrerin lobt … (der Junge)", "Die Lehrerin lobt den Jungen."],
      ["Schreiben Sie den ganzen Satz: Das ist das Büro … (der Kunde, Genitiv)", "Das ist das Büro des Kunden."],
    ],
    more: [
      ["easy", "Bitte schreiben Sie Ihren ___ auf das Formular.", "Namen", ["Name", "Namen", "Namens"]],
      ["easy", "Mein ___ heißt Karim.", "Nachbar", ["Nachbar", "Nachbarn", "Nachbars"]],
      ["medium", "Er ist mit einem netten ___ befreundet. (der Mensch)", "Menschen"],
      ["medium", "Ich schreibe eine E-Mail an ___ Aumann. (der Herr)", "Herrn"],
      ["hard", "Schreiben Sie den ganzen Satz: Wir sprechen über … (der Journalist)", "Wir sprechen über den Journalisten."],
      ["hard", "Schreiben Sie den ganzen Satz: Das ist die Wohnung … (mein Nachbar, Genitiv)", "Das ist die Wohnung meines Nachbarn."],
    ],
    lesson: {
      visuals: [
        { kind: "table", title: "One form for the subject, one for the rest", head: ["", "Kollege", "Student", "Herr"],
          rows: [["Nominative", "{N:der} Kollege", "{N:der} Student", "{N:der} Herr"], ["Accusative", "{A:den} Kollege*n*", "{A:den} Student*en*", "{A:den} Herr*n*"], ["Dative", "{D:dem} Kollege*n*", "{D:dem} Student*en*", "{D:dem} Herr*n*"], ["Genitive", "des Kollege*n*", "des Student*en*", "des Herr*n*"]],
          note: "The plural is die Kollegen, die Studenten, die Herren." },
      ],
      points: [
        { title: "Which nouns?", text: "Look for masculine nouns that end in -e and name a person or animal: der Junge, der Kunde, der Löwe. Add nouns ending in -ent, -ist, -ant and -oge, and a few short ones: Mensch, Herr, Nachbar.", examples: [
          ["Ich kenne den *Kunden* gut.", "I know the customer well."],
          ["Sie spricht mit einem *Journalisten*.", "She's talking to a journalist."],
          ["Der Arzt hilft dem *Patienten*.", "The doctor is helping the patient."],
        ] },
        { title: "In letters and e-mails", text: "In an address you write an Herrn Weber. In the greeting the ending disappears: Sehr geehrter Herr Weber.", examples: [
          ["Die E-Mail ist für *Herrn* Weber.", "The e-mail is for Mr Weber."],
          ["Ich habe den *Namen* nicht verstanden.", "I didn't catch the name."],
          ["Sehr geehrter *Herr* Weber, …", "Dear Mr Weber, …"],
        ] },
      ],
      traps: [
        ["Ich habe den Kollege gefragt.", "Ich habe den *Kollegen* gefragt.", "Accusative: add -n."],
        ["Ich spreche mit Herr Weber.", "Ich spreche mit *Herrn* Weber.", "Dative: Herrn."],
        ["Der Kunden ist zufrieden.", "Der *Kunde* ist zufrieden.", "The subject in the singular stays without -n."],
      ],
    },
  },
];
