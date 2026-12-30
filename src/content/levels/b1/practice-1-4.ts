import type { Practice } from "../build.ts";
import { discuss, plan } from "./speaking.ts";

export const PRACTICE_1_4: Practice[] = [
  {
    sentences: {
      title: "Write whole sentences", tag: "VF", hint: "Find the verb form first. Then check that the verb is in position 2.", rule: "Früher hatte ich … · Seit drei Monaten gehe ich … · Während der Pause lese ich …",
      tasks: [
        ["Schreiben Sie im Präteritum: Ich stehe um sechs Uhr auf.", "Ich stand um sechs Uhr auf."],
        ["Schreiben Sie im Präteritum: Wir treffen uns jeden Freitag im Café.", "Wir trafen uns jeden Freitag im Café."],
        ["Ordnen Sie. Beginnen Sie mit *früher*: ich / viel mehr Zeit / hatte / für meine Freunde", "Früher hatte ich viel mehr Zeit für meine Freunde."],
        ["Ordnen Sie. Beginnen Sie mit *seit*: ich / drei Monaten / jeden Dienstag / schwimmen / gehe", "Seit drei Monaten gehe ich jeden Dienstag schwimmen."],
        ["Schreiben Sie einen Satz. Beginnen Sie mit *während der Pause*: Ich lese die Zeitung.", "Während der Pause lese ich die Zeitung."],
      ],
    },
    cloze: {
      title: "E-Mail an eine alte Freundin",
      text: [
        "Liebe Miriam,",
        "vielen Dank {1} deine E-Mail! Ich habe mich sehr darüber {2}. Du fragst, wie es mir geht. {3} einem Monat habe ich eine neue Arbeit angefangen, und mein Tagesablauf ist jetzt ganz anders. Früher {4} ich bis acht Uhr schlafen, heute klingelt der Wecker schon um halb sechs.",
        "Am Anfang war ich abends {5} müde, dass ich sofort eingeschlafen bin. Inzwischen geht es besser, {6} ich an zwei Tagen pro Woche früher Feierabend habe. Dann treffe ich {7} mit Freunden oder gehe ins Schwimmbad.",
        "Hast du nächste Woche Zeit? {8} du Lust hast, können wir zusammen essen gehen.",
        "Liebe Grüße\nSamira",
      ],
      gaps: [
        ["für", "über", "an", "You thank someone für something: vielen Dank für …"],
        ["gefreut", "freuen", "freute", "Perfekt: haben + participle, so ich habe mich gefreut."],
        ["Vor", "Seit", "Während", "The new job started at one point in the past: vor einem Monat. Seit needs something that is still going on."],
        ["konnte", "kann", "könnte", "Früher tells you it is past: ich konnte. Könnte is Konjunktiv II."],
        ["so", "sehr", "zu", "so + adjective …, dass shows the result."],
        ["weil", "obwohl", "denn", "The clause gives a reason and the verb is at the end: weil. After denn the verb would be in position 2."],
        ["mich", "mir", "sich", "sich treffen takes the accusative: ich treffe mich."],
        ["Wenn", "Wann", "Ob", "A condition starts with wenn. Wann asks about a time."],
      ],
    },
    words: [
      ["Nach ___ gehe ich mit Kollegen etwas essen. (end of the working day)", "Feierabend"],
      ["Ich bin morgen krank. Können wir den Termin auf Montag ___? (postpone)", "verschieben"],
      ["Der Film beginnt gleich. Wir müssen uns ___! (hurry)", "beeilen"],
      ["Er kommt nie zu spät. Er ist immer ___. (on time)", "pünktlich"],
      ["Sie spielt seit fünf Jahren Handball im ___. (club)", "Verein"],
      ["In meiner ___ gab es noch kein Internet. (childhood)", "Kindheit"],
    ],
    reading: {
      title: "Keine Zeit? Ein Experiment",
      text: [
        "„Ich habe keine Zeit.“ Diesen Satz sagte Nadine Vogt, Mutter von zwei Kindern und Verkäuferin, früher fast jeden Tag. Vor einem halben Jahr wollte sie es genau wissen: Zwei Wochen lang schrieb sie in ein kleines Heft, was sie von morgens bis abends machte.",
        "Das Ergebnis überraschte sie. Nicht die Arbeit und auch nicht der Haushalt waren das Problem. „Ich verbrachte jeden Tag fast zwei Stunden am Handy, ohne es zu merken“, erzählt die 38-Jährige. „Ich wollte nur kurz eine Nachricht lesen, und plötzlich war eine halbe Stunde vorbei.“",
        "Nadine änderte zuerst nur eine Sache: Nach dem Abendessen legte sie das Handy in eine Schublade im Flur. Die ersten Tage waren schwierig, denn sie hatte Angst, etwas Wichtiges zu verpassen. Nach einer Woche vermisste sie das Telefon aber kaum noch. Stattdessen spielte sie mit den Kindern Karten oder las ein Buch.",
        "Perfekt ist ihr Alltag heute trotzdem nicht. Auch jetzt gibt es Tage, an denen alles zu viel ist. „Aber ich sage nicht mehr, dass ich keine Zeit habe“, meint Nadine. „Ich sage: Das ist mir im Moment nicht so wichtig. Das ist ehrlicher, und oft merke ich dann, dass es mir doch wichtig ist.“",
      ],
      tasks: [
        ["Warum hat Nadine alles in ein Heft geschrieben?", "Sie wollte wissen, womit sie ihre Zeit verbringt.", "Sie wollte ihre Arbeitszeit für die Chefin notieren.", "Sie wollte ein Buch über ihren Alltag schreiben.", "schrieb sie in ein kleines Heft, was sie von morgens bis abends machte"],
        ["Was hat sie dabei entdeckt?", "Sie benutzte das Handy viel länger als gedacht.", "Der Haushalt dauerte zu lange.", "Sie arbeitete jeden Tag zwei Stunden zu viel.", "Ich verbrachte jeden Tag fast zwei Stunden am Handy, ohne es zu merken"],
        ["Wie waren die ersten Abende ohne Handy?", "Sie machte sich Sorgen, etwas nicht zu erfahren.", "Sie war sofort entspannter.", "Die Kinder waren dagegen.", "sie hatte Angst, etwas Wichtiges zu verpassen"],
        ["Wie ist Nadines Alltag heute?", "Besser, aber manchmal noch stressig.", "Völlig ohne Stress.", "Genauso wie vor dem Experiment.", "Auch jetzt gibt es Tage, an denen alles zu viel ist."],
        ["Was ist die wichtigste Aussage des Textes?", "Zeit haben heißt auch: entscheiden, was wichtig ist.", "Familien sollten kein Handy besitzen.", "Wer arbeitet, kann keine Hobbys haben.", "Ich sage: Das ist mir im Moment nicht so wichtig."],
      ],
    },
    speaking: discuss("Mehr Freizeit oder mehr Geld?", [
      "Katrin, 45, Buchhalterin: „Ich arbeite nur noch vier Tage pro Woche. Ich verdiene weniger, aber ich habe endlich Zeit für mich. Das ist mir wichtiger als ein neues Auto.“",
      "Emre, 29, Elektriker: „Im Moment arbeite ich viel und mache oft Überstunden. So kann ich Geld für später sparen. Freizeit habe ich genug, wenn ich älter bin.“",
    ], "In den Texten geht es um Arbeitszeit und Freizeit. Katrin ist der Meinung, dass Zeit wichtiger ist als Geld. Deshalb arbeitet sie nur vier Tage pro Woche. Emre sieht das anders: Er macht viele Überstunden, weil er sparen möchte. Ich verstehe beide, aber ich bin eher Katrins Meinung. Ich habe die Erfahrung gemacht, dass ich krank werde, wenn ich zu viel arbeite. Viele Leute sehen ihre Kinder kaum, weil sie sechs Tage pro Woche arbeiten. Das möchte ich nicht. Wie sehen Sie das?"),
    writing: [
      {
        prompt: "Dein Freund Tobias schreibt: „Ich komme im Juni für ein Wochenende in deine Stadt. Hast du Zeit für mich? Und was können wir zusammen machen?“ Antworte Tobias", min: 80, max: 110,
        points: ["Freu dich über den Besuch.", "Erklär, wann du arbeiten musst.", "Schlag zwei Aktivitäten vor.", "Frag, wo er übernachten möchte."],
        model: "Lieber Tobias,\nwas für eine schöne Nachricht! Ich freue mich sehr, dass du mich endlich besuchst. Am Samstag muss ich leider bis 14 Uhr arbeiten, aber danach habe ich das ganze Wochenende frei. Wie wäre es, wenn wir am Samstagabend zu einem Konzert im Stadtpark gehen? Am Sonntag könnten wir eine Radtour am Fluss machen, wenn das Wetter gut ist. Fahrräder kann man hier günstig leihen. Wo möchtest du denn übernachten? Mein Sofa ist nicht groß, aber bequem. Sag mir bitte auch, wann dein Zug ankommt, dann hole ich dich am Bahnhof ab.\nBis bald und liebe Grüße\nSam",
      },
      {
        prompt: "Du trainierst in einem Sportverein, kannst aber ab nächstem Monat donnerstags nicht mehr kommen. Schreib an den Trainer, Herrn Weber", min: 80, max: 110,
        points: ["Erklär dein Problem.", "Sag, was dir am Training gefällt.", "Frag nach einer anderen Gruppe.", "Bitte um ein kurzes Gespräch."],
        model: "Sehr geehrter Herr Weber,\nseit zwei Jahren trainiere ich jeden Donnerstag in Ihrer Gruppe. Leider habe ich ab nächstem Monat donnerstags Spätschicht und kann deshalb nicht mehr kommen. Das finde ich sehr schade, weil mir das Training viel Spaß macht und ich dort nette Leute kennengelernt habe. Ich möchte auf keinen Fall mit dem Sport aufhören. Gibt es vielleicht eine andere Gruppe, die am Dienstag oder am Wochenende trainiert? Könnten wir nächste Woche vor dem Training kurz darüber sprechen? Ich bin am Donnerstag schon ab 18 Uhr in der Halle.\nMit freundlichen Grüßen\nSam Novak",
      },
    ],
  },
  {
    sentences: {
      title: "Write whole sentences", tag: "VP", hint: "zu + infinitive goes to the end. In a polite question the verb comes first.", rule: "…, eine Stelle zu suchen. · Könnten Sie mir … erklären?",
      tasks: [
        ["Schreiben Sie mit *zu*. Beginnen Sie mit *ich habe vor*: eine neue Stelle suchen", "Ich habe vor, eine neue Stelle zu suchen."],
        ["Schreiben Sie mit *zu*. Beginnen Sie mit *vergessen Sie nicht*: den Kunden zurückrufen", "Vergessen Sie nicht, den Kunden zurückzurufen."],
        ["Fragen Sie höflich mit *könnten*: Erklären Sie mir das Programm!", "Könnten Sie mir das Programm erklären?|Könnten Sie mir bitte das Programm erklären?|Könnten Sie mir das Programm bitte erklären?"],
        ["Fragen Sie höflich mit *würden*: Schicken Sie mir den Vertrag!", "Würden Sie mir den Vertrag schicken?|Würden Sie mir bitte den Vertrag schicken?|Würden Sie mir den Vertrag bitte schicken?"],
        ["Ordnen Sie. Beginnen Sie mit *ich*: interessiere / für / mich / die Stelle / als Verkäufer", "Ich interessiere mich für die Stelle als Verkäufer."],
      ],
    },
    cloze: {
      title: "Bewerbung als Verkäufer",
      text: [
        "Sehr geehrte Frau Sommer,",
        "in der Zeitung habe ich {1} Anzeige gelesen und bewerbe mich {2} die Stelle als Verkäufer. Ich habe drei Jahre in einem Elektromarkt gearbeitet. Dort war ich {3} die Beratung der Kunden zuständig.",
        "Zurzeit besuche ich einen Deutschkurs, {4} meine Sprachkenntnisse zu verbessern. Es macht mir viel Spaß, mit Menschen {5}. Außerdem bin ich es {6}, auch am Wochenende zu arbeiten.",
        "Ich könnte ab dem 1. Oktober bei Ihnen {7}. Über eine Einladung zu einem Gespräch {8} ich mich sehr freuen.",
        "Mit freundlichen Grüßen\nDaniel Osei",
      ],
      gaps: [
        ["Ihre", "Ihrer", "Ihren", "die Anzeige is feminine; lesen takes the accusative: Ihre Anzeige."],
        ["um", "für", "auf", "Fixed preposition: sich bewerben um."],
        ["für", "um", "mit", "Fixed preposition: zuständig für."],
        ["um", "damit", "weil", "um … zu gives a purpose with the same subject. The zu later in the clause tells you."],
        ["zu arbeiten", "arbeiten", "gearbeitet", "es macht Spaß, … zu + infinitive."],
        ["gewohnt", "gewöhnlich", "gewonnen", "es gewohnt sein = to be used to it."],
        ["anfangen", "anzufangen", "angefangen", "After könnte you need the infinitive without zu."],
        ["würde", "wäre", "hätte", "würde + infinitive: ich würde mich freuen."],
      ],
    },
    words: [
      ["Bitte lesen Sie den ___, bevor Sie ihn unterschreiben. (contract)", "Vertrag"],
      ["Im Dezember haben wir viel zu tun. Ich muss oft ___ machen. (hours of overtime)", "Überstunden"],
      ["Die ___ beginnt um neun Uhr im großen Büro. (meeting)", "Besprechung"],
      ["In meinem neuen Job ___ ich mehr als früher. (earn)", "verdiene"],
      ["Sie arbeitet in ___, weil sie nachmittags auf die Kinder aufpasst. (part-time)", "Teilzeit"],
      ["Er hat seine Stelle ___ und sucht jetzt etwas Neues. (given notice)", "gekündigt"],
    ],
    reading: {
      title: "Vier Tage Arbeit, drei Tage frei?",
      text: [
        "Immer mehr Firmen testen die Vier-Tage-Woche. Wir haben unsere Leserinnen und Leser gefragt, was sie davon halten.",
        "Ines, 34, Grafikerin: In unserem Büro arbeiten wir seit einem Jahr nur noch von Montag bis Donnerstag. Zuerst hatte ich Zweifel, ob wir alles schaffen. Aber wir machen kürzere Besprechungen und sind konzentrierter. Am Freitag erledige ich Termine, für die ich früher Urlaub nehmen musste. Ich möchte nie wieder zurück.",
        "Holger, 51, Altenpfleger: Für Büros mag das funktionieren. Bei uns müssen aber auch am Wochenende Menschen versorgt werden. Wenn alle weniger arbeiten, brauchen wir mehr Personal, und das finden wir schon heute nicht. Zuerst sollte man die Arbeitsbedingungen in der Pflege verbessern.",
        "Milena, 27, Bäckerin: Ich habe es ausprobiert und bin wieder zu fünf Tagen zurückgekehrt. Vier Tage bedeuteten bei uns nämlich jeweils zehn Stunden. Danach war ich so erschöpft, dass ich am freien Tag nur geschlafen habe.",
        "Jürgen, 58, Inhaber einer Tischlerei: Ich war skeptisch, habe es aber vor zwei Jahren eingeführt, weil ich keine Lehrlinge mehr gefunden habe. Seitdem bekomme ich wieder Bewerbungen. Die Kunden mussten sich erst daran gewöhnen, dass freitags niemand ans Telefon geht.",
      ],
      tasks: [
        ["Wem hat die Vier-Tage-Woche geholfen, neue Mitarbeiter zu finden?", "Jürgen", "Ines", "Holger", "Seitdem bekomme ich wieder Bewerbungen."],
        ["Wer war von den langen Arbeitstagen zu müde?", "Milena", "Jürgen", "Ines", "Danach war ich so erschöpft"],
        ["Wer glaubt, dass die Vier-Tage-Woche im eigenen Beruf kaum möglich ist?", "Holger", "Milena", "Jürgen", "Wenn alle weniger arbeiten, brauchen wir mehr Personal, und das finden wir schon heute nicht."],
        ["Wer sagt, dass sie oder er nicht mehr anders arbeiten möchte?", "Ines", "Jürgen", "Milena", "Ich möchte nie wieder zurück."],
        ["Was hat sich im Büro von Ines geändert?", "Die Besprechungen dauern nicht mehr so lange.", "Die Chefin ist freitags allein im Büro.", "Alle nehmen mehr Urlaub als früher.", "wir machen kürzere Besprechungen und sind konzentrierter"],
      ],
    },
    speaking: plan("Abschied einer Kollegin", "Ihre Kollegin Frau Albrecht geht in Rente. Sie möchten im Büro eine kleine Feier für sie organisieren.", ["Wann und wo?", "Geschenk", "Essen und Getränke", "Wer sagt ein paar Worte?", "Wer bezahlt was?"], [
      "A: Frau Albrecht geht Ende des Monats in Rente. Ich schlage vor, dass wir am letzten Freitag eine Feier machen.",
      "B: Gute Idee. Wie wäre es um 15 Uhr in der Kantine? Dann haben fast alle Feierabend.",
      "A: 15 Uhr passt, aber die Kantine ist freitags geschlossen. Ich finde es besser, wenn wir den großen Besprechungsraum nehmen.",
      "B: Einverstanden. Was schenken wir ihr? Sie arbeitet gern im Garten.",
      "A: Dann könnten wir einen Gutschein für eine Gärtnerei kaufen. Jeder gibt fünf Euro.",
      "B: Das finde ich gut. Könntest du dich um das Geld kümmern? Ich bestelle Kuchen und besorge Getränke.",
      "A: Gern. Und wer sagt ein paar Worte?",
      "B: Ich frage den Chef. Dann machen wir es so!",
    ]),
    writing: [
      {
        prompt: "Deine Freundin Aylin schreibt: „Du hast doch letzten Monat eine neue Stelle angefangen! Wie ist es dort? Ich überlege auch, meinen Job zu wechseln.“ Antworte Aylin", min: 80, max: 110,
        points: ["Beschreib deine neuen Aufgaben.", "Erzähl von deinen Kollegen.", "Was ist schwieriger als früher?", "Gib Aylin einen Rat."],
        model: "Liebe Aylin,\ndanke, dass du fragst! Seit vier Wochen arbeite ich jetzt im Lager einer Möbelfirma. Ich bin für die Bestellungen zuständig und kontrolliere die Ware, wenn sie ankommt. Meine Kollegen sind sehr hilfsbereit und erklären mir alles in Ruhe. Schwierig ist nur das frühe Aufstehen, weil meine Schicht schon um sechs Uhr beginnt. Außerdem muss ich viele neue Fachwörter lernen. Trotzdem bin ich froh, dass ich gewechselt habe. Mein Rat: Such zuerst eine neue Stelle und kündige erst danach. Sprich auch mit Leuten, die dort schon arbeiten.\nLiebe Grüße\nSam",
      },
      {
        prompt: "Du möchtest im August drei Wochen Urlaub nehmen. Schreib eine E-Mail an deine Chefin, Frau Reinhardt", min: 80, max: 110,
        points: ["Wann genau möchtest du Urlaub?", "Warum brauchst du drei Wochen?", "Wer kann dich vertreten?", "Bitte um eine Antwort bis Ende der Woche."],
        model: "Sehr geehrte Frau Reinhardt,\nich möchte gern vom 4. bis zum 22. August Urlaub beantragen. Normalerweise nehme ich nur zwei Wochen am Stück. In diesem Sommer heiratet aber mein Bruder in meiner Heimat, und die Reise dorthin dauert allein zwei Tage. Deshalb brauche ich diesmal etwas mehr Zeit. Ich habe schon mit Herrn Okafor gesprochen. Er ist bereit, meine Aufgaben in dieser Zeit zu übernehmen. Vor dem Urlaub zeige ich ihm natürlich alles Wichtige. Könnten Sie mir bitte bis Ende der Woche sagen, ob das möglich ist? Dann kann ich die Flüge buchen.\nMit freundlichen Grüßen\nSam Novak",
      },
    ],
  },
  {
    sentences: {
      title: "Active or passive: write whole sentences", tag: "VF", hint: "The object of the active sentence becomes the subject. Leave out man.", rule: "Man renoviert die Schule. → Die Schule wird renoviert.",
      tasks: [
        ["Schreiben Sie im Passiv Präsens: Man renoviert die Schule.", "Die Schule wird renoviert."],
        ["Schreiben Sie im Passiv Präteritum: Man eröffnete das Museum im Mai.", "Das Museum wurde im Mai eröffnet.|Im Mai wurde das Museum eröffnet."],
        ["Schreiben Sie im Passiv Perfekt: Man hat den Artikel korrigiert.", "Der Artikel ist korrigiert worden."],
        ["Schreiben Sie im Passiv Präteritum mit *von*: Eine Studentin schrieb den Beitrag.", "Der Beitrag wurde von einer Studentin geschrieben."],
        ["Schreiben Sie im Aktiv: Das Interview wird von einer Journalistin geführt.", "Eine Journalistin führt das Interview."],
      ],
    },
    cloze: {
      title: "E-Mail an die Redaktion",
      text: [
        "Liebe Redaktion,",
        "gestern habe ich Ihren Artikel {1} das neue Kino gelesen. Er hat mir gut gefallen, {2} zwei Informationen sind leider falsch.",
        "Das Kino wurde nicht am Samstag, {3} schon am Donnerstag eröffnet. Ich war selbst dort. Außerdem {4} die Filme nicht nur auf Deutsch gezeigt. Jeden Mittwoch läuft ein Film in der Sprache, in {5} er gedreht wurde.",
        "Viele Leser verlassen sich {6} Ihre Zeitung. Deshalb ist es wichtig, dass solche Fehler schnell korrigiert {7}.",
        "Ich würde mich freuen, {8} Sie morgen eine kurze Korrektur veröffentlichen.",
        "Mit freundlichen Grüßen\nPetra Lindner",
      ],
      gaps: [
        ["über", "von", "mit", "ein Artikel über + accusative."],
        ["aber", "sondern", "oder", "aber shows a contrast. sondern only follows a negative."],
        ["sondern", "aber", "oder", "nicht …, sondern corrects a statement."],
        ["werden", "wird", "worden", "Passive with a plural subject: die Filme werden gezeigt."],
        ["der", "die", "dem", "in + dative, and die Sprache is feminine: in der."],
        ["auf", "an", "für", "Fixed preposition: sich verlassen auf."],
        ["werden", "worden", "wird", "Passive, plural subject, verb at the end after dass: korrigiert werden."],
        ["wenn", "ob", "wann", "ich würde mich freuen, wenn … names a condition."],
      ],
    },
    words: [
      ["Auf der ersten Seite steht die ___ in großen Buchstaben. (headline)", "Schlagzeile"],
      ["Woher kommt diese Information? Du musst immer die ___ prüfen. (source)", "Quelle"],
      ["Laut einer ___ hören die meisten Leute in unserer Stadt täglich Radio. (survey)", "Umfrage"],
      ["Die App kann man kostenlos ___. (download)", "herunterladen"],
      ["Ich lese die Zeitung nicht mehr und möchte mein ___ kündigen. (subscription)", "Abonnement|Abo"],
      ["Meiner ___ nach gibt es im Fernsehen zu viel Werbung. (opinion)", "Meinung"],
    ],
    reading: {
      title: "Vier Wochen ohne Nachrichten",
      text: [
        "Kriege, Krisen, Katastrophen: Wer jeden Tag viele Nachrichten liest, fühlt sich oft schlecht. Der Lehrer Bastian Roth hat deshalb einen Versuch gemacht. Vier Wochen lang hat er weder Zeitung gelesen noch Nachrichten gesehen. Auch die Apps auf seinem Handy wurden gelöscht.",
        "„In der ersten Woche war ich nervös“, erzählt er. „Ich hatte das Gefühl, dass überall etwas passiert und ich nichts davon weiß.“ Doch bald schlief er besser und hatte morgens mehr Ruhe. In der Pause sprachen die Kollegen allerdings oft über Themen, bei denen er nicht mitreden konnte. Einmal stand er sogar vor einer geschlossenen Schule, weil er nicht wusste, dass wegen eines Sturms der Unterricht ausfiel.",
        "Nach vier Wochen war für Roth klar: Ganz ohne Nachrichten möchte er nicht leben. „Wer in einer Demokratie wählen darf, sollte auch informiert sein“, findet er. Geändert hat er seine Gewohnheiten trotzdem. Er liest jetzt nur noch einmal am Tag Nachrichten, und zwar am Nachmittag. Die Zeitung am Wochenende hat er wieder abonniert. Meldungen auf dem Handy bleiben dagegen ausgeschaltet.",
        "Im Unterricht spricht er nun öfter mit seinen Schülern darüber, wie man gute Quellen erkennt. Einige von ihnen wollen den Versuch nach den Ferien selbst machen, aber nur für eine Woche.",
      ],
      tasks: [
        ["Warum hat Bastian Roth den Versuch gemacht?", "Zu viele Nachrichten tun vielen Menschen nicht gut.", "Seine Schule hat es von ihm verlangt.", "Er wollte Geld für die Zeitung sparen.", "Wer jeden Tag viele Nachrichten liest, fühlt sich oft schlecht."],
        ["Welchen Nachteil hatte der Versuch?", "Er erfuhr eine wichtige Information nicht.", "Er konnte schlechter schlafen.", "Seine Kollegen sprachen nicht mehr mit ihm.", "weil er nicht wusste, dass wegen eines Sturms der Unterricht ausfiel"],
        ["Was denkt er nach den vier Wochen?", "Es ist wichtig, informiert zu sein.", "Nachrichten sind überflüssig.", "Nur das Fernsehen ist glaubwürdig.", "Wer in einer Demokratie wählen darf, sollte auch informiert sein"],
        ["Wie informiert er sich heute?", "Einmal am Tag, am Nachmittag.", "Morgens vor der Arbeit auf dem Handy.", "Nur noch am Wochenende.", "Er liest jetzt nur noch einmal am Tag Nachrichten"],
        ["Was planen einige Schüler?", "Sie möchten eine Woche lang auf Nachrichten verzichten.", "Sie möchten eine Schülerzeitung gründen.", "Sie möchten vier Wochen ohne Handy leben.", "Einige von ihnen wollen den Versuch nach den Ferien selbst machen, aber nur für eine Woche."],
      ],
    },
    speaking: discuss("Handys in der Schule", [
      "Sabine, 48, Lehrerin: „In der Schule sollten Handys verboten sein. Ohne Handy sprechen die Kinder in der Pause miteinander und können sich im Unterricht besser konzentrieren.“",
      "Yusuf, 36, Vater: „Ich bin gegen ein Verbot. Kinder müssen lernen, mit dem Handy richtig umzugehen. Außerdem möchte ich meine Tochter im Notfall erreichen.“",
    ], "In den Texten geht es um Handys in der Schule. Sabine ist der Meinung, dass sie verboten werden sollten, weil die Kinder sonst nicht miteinander reden. Yusuf sieht das anders: Er findet, dass Kinder den richtigen Umgang lernen müssen. Ich bin auch gegen ein komplettes Verbot. Ein Kompromiss wäre gut: Im Unterricht bleibt das Handy in der Tasche, und in der Pause darf man es kurz benutzen. Ich habe die Erfahrung gemacht, dass Verbote allein nicht helfen. Wie sehen Sie das?"),
    writing: [
      {
        prompt: "Du hast ein Zeitungsabonnement und möchtest es kündigen. Schreib an den Kundenservice", min: 80, max: 110,
        points: ["Seit wann hast du das Abonnement?", "Warum möchtest du kündigen?", "Wann soll es enden?", "Bitte um eine schriftliche Bestätigung."],
        model: "Sehr geehrte Damen und Herren,\nseit zwei Jahren habe ich die Tageszeitung bei Ihnen abonniert. Hiermit möchte ich mein Abonnement zum 30. September kündigen. Die Artikel haben mir immer gut gefallen. Leider habe ich morgens aber kaum noch Zeit zum Lesen, und in den letzten Wochen wurde die Zeitung mehrmals erst am Nachmittag geliefert. Nachrichten lese ich inzwischen meistens online. Falls es bei Ihnen ein günstiges Angebot nur für das Wochenende gibt, würde ich mich über Informationen freuen. Bitte bestätigen Sie mir die Kündigung schriftlich. Meine Kundennummer ist 48213.\nMit freundlichen Grüßen\nSam Novak",
      },
      {
        prompt: "Dein Freund Leo schreibt: „Meine Mutter liest im Internet oft komische Nachrichten und glaubt alles. Was soll ich machen?“ Antworte Leo", min: 80, max: 110,
        points: ["Zeig, dass du das Problem verstehst.", "Erzähl von einer eigenen Erfahrung.", "Erklär, wie man gute Quellen erkennt.", "Biete Leo deine Hilfe an."],
        model: "Lieber Leo,\ndas kenne ich gut! Mein Onkel hat mir letzte Woche auch eine Nachricht geschickt, die völlig falsch war. Er war überrascht, als ich ihm die richtigen Informationen gezeigt habe. Sei bitte geduldig mit deiner Mutter, denn manche Falschmeldungen sehen wirklich echt aus. Erklär ihr, dass sie immer drei Dinge prüfen sollte: Wer hat den Text geschrieben? Wie alt ist er? Und berichten auch andere Zeitungen darüber? Wenn du möchtest, komme ich am Sonntag vorbei. Dann schauen wir uns zusammen ein paar Beispiele an.\nBis dann und liebe Grüße\nSam",
      },
    ],
  },
  {
    sentences: {
      title: "Join and extend sentences", tag: "KA", hint: "The relative pronoun has the gender of the noun. Its case depends on its job in the clause.", rule: "die Jacke, die ich gekauft habe · der Drucker, den ich umtauschen möchte",
      tasks: [
        ["Verbinden Sie mit einem Relativsatz: Das ist die Jacke. Ich habe sie gestern gekauft.", "Das ist die Jacke, die ich gestern gekauft habe."],
        ["Verbinden Sie mit einem Relativsatz: Wo ist der Verkäufer? Er hat mir geholfen.", "Wo ist der Verkäufer, der mir geholfen hat?"],
        ["Verbinden Sie mit einem Relativsatz: Das ist der Drucker. Ich möchte ihn umtauschen.", "Das ist der Drucker, den ich umtauschen möchte."],
        ["Ergänzen Sie zuerst *rot*, dann *günstig*: Ich habe einen Pullover in einem Geschäft gefunden.", "Ich habe einen roten Pullover in einem günstigen Geschäft gefunden."],
        ["Ergänzen Sie zuerst *alt*, dann *neu*: Ich tausche mein Handy gegen ein Handy.", "Ich tausche mein altes Handy gegen ein neues Handy.|Ich tausche mein altes Handy gegen ein neues."],
      ],
    },
    cloze: {
      title: "Reklamation",
      text: [
        "Sehr geehrte Damen und Herren,",
        "am 12. April habe ich in Ihrem Online-Shop eine Kaffeemaschine {1}. Das Gerät, {2} gestern geliefert wurde, funktioniert leider nicht. Wenn ich es einschalte, {3} nur ein rotes Licht.",
        "Ich habe die Maschine {4} der Anleitung geprüft, aber ohne Erfolg. Das ist sehr ärgerlich, {5} ich sie für eine Familienfeier brauche.",
        "Bitte schicken Sie mir ein {6} Gerät. {7} das nicht möglich ist, möchte ich mein Geld zurückbekommen. Die Rechnung finden Sie {8} Anhang.",
        "Mit freundlichen Grüßen\nJelena Markovic",
      ],
      gaps: [
        ["bestellt", "bestellen", "bestellte", "Perfekt: habe + participle at the end."],
        ["das", "die", "den", "das Gerät is neuter and the subject of the relative clause."],
        ["leuchtet", "leuchten", "geleuchtet", "The subject is ein rotes Licht, singular."],
        ["nach", "für", "durch", "nach + dative = following the instructions. für and durch take the accusative."],
        ["weil", "deshalb", "obwohl", "It gives the reason and the verb is at the end."],
        ["neues", "neuen", "neue", "ein + neuter noun: ein neues Gerät."],
        ["Falls", "Ob", "Damit", "Falls introduces a condition: if that is not possible."],
        ["im", "am", "zum", "The invoice is in the attachment: im Anhang."],
      ],
    },
    words: [
      ["Vor dem Kauf ___ ich immer die Preise. (compare)", "vergleiche"],
      ["Auf das Fahrrad gibt es drei Jahre ___. (guarantee)", "Garantie"],
      ["Die Konzertkarten sind leider schon ___. (sold out)", "ausverkauft"],
      ["Mit der Kundenkarte bekommen Sie zehn Prozent ___. (discount)", "Rabatt"],
      ["Eine so teure Uhr kann ich mir nicht ___. (afford)", "leisten"],
      ["Nach langem Überlegen habe ich mich für das rote Sofa ___. (decided)", "entschieden"],
    ],
    reading: {
      title: "Ein Jahr ohne neue Kleidung",
      text: [
        "Am 1. Januar habe ich meinen Kleiderschrank ausgeräumt und gezählt: 143 Teile! Zwanzig davon hatte ich noch nie getragen, an einigen hing sogar noch das Preisschild. An diesem Tag habe ich beschlossen, ein Jahr lang keine neuen Sachen zu kaufen. Erlaubt waren nur gebrauchte Kleidung und Tauschen.",
        "Die ersten Wochen waren leichter, als ich gedacht hatte. Schwierig wurde es im März, als eine Kollegin mich zu ihrer Hochzeit einlud. Früher hätte ich sofort ein Kleid bestellt. Diesmal habe ich eine Freundin gefragt, die dieselbe Größe hat. Ihr grünes Kleid hat mir so gut gefallen, dass wir seitdem regelmäßig tauschen.",
        "Natürlich gab es auch Probleme. Für meine kaputten Winterschuhe habe ich im Secondhandladen keinen passenden Ersatz gefunden. Also habe ich sie zum Schuster gebracht. Die Reparatur war fast so teuer wie ein neues Paar, aber die Schuhe halten jetzt sicher noch viele Jahre.",
        "Am Ende habe ich ungefähr 600 Euro gespart. Das ist schön, aber etwas anderes ist mir wichtiger: Ich weiß jetzt, was mir wirklich steht und was ich brauche. In Zukunft werde ich wieder neue Sachen kaufen, aber höchstens fünf Teile pro Jahr. Und Werbe-E-Mails von Modefirmen habe ich alle abbestellt. – Carla",
      ],
      tasks: [
        ["Warum hat Carla mit dem Projekt begonnen?", "Sie merkte, dass sie zu viele Sachen hatte.", "Sie hatte ihre Arbeit verloren.", "Eine Freundin hatte sie dazu eingeladen.", "Zwanzig davon hatte ich noch nie getragen"],
        ["Was war in dem Jahr erlaubt?", "Kleidung aus dem Secondhandladen", "fünf neue Teile", "ein neues Paar Schuhe", "Erlaubt waren nur gebrauchte Kleidung und Tauschen."],
        ["Was hat Carla zur Hochzeit getragen?", "ein Kleid von einer Freundin", "ein neues Kleid aus dem Internet", "ein altes Kleid aus ihrem Schrank", "Ihr grünes Kleid hat mir so gut gefallen"],
        ["Was sagt sie über die Winterschuhe?", "Die Reparatur war teuer, hat sich aber gelohnt.", "Sie hat im Secondhandladen ein anderes Paar gekauft.", "Sie musste die Schuhe wegwerfen.", "die Schuhe halten jetzt sicher noch viele Jahre"],
        ["Was ist für sie das wichtigste Ergebnis?", "Sie weiß besser, was zu ihr passt.", "Sie hat 600 Euro gespart.", "Sie kauft nie wieder neue Kleidung.", "Ich weiß jetzt, was mir wirklich steht und was ich brauche."],
      ],
    },
    speaking: plan("Flohmarkt im Hof", "Sie möchten mit Ihren Nachbarn einen Flohmarkt organisieren.", ["Wann und wo?", "Was wird verkauft?", "Werbung", "Essen und Getränke", "Was passiert mit dem Geld?"], [
      "A: Ich schlage vor, dass wir den Flohmarkt am ersten Samstag im Juni machen. Dann ist es warm.",
      "B: Das passt mir gut. Und wo? Im Hof ist nicht viel Platz.",
      "A: Wie wäre es, wenn wir zusätzlich die Wiese hinter dem Haus benutzen?",
      "B: Gute Idee, aber dafür müssen wir die Hausverwaltung fragen. Könntest du dich darum kümmern?",
      "A: Ja, ich schreibe morgen eine E-Mail. Und wie machen wir Werbung?",
      "B: Ich kann Zettel drucken und im Supermarkt aufhängen. Außerdem backe ich Kuchen, den wir verkaufen können.",
      "A: Super. Ich finde es besser, wenn wir das Geld vom Kuchen spenden, zum Beispiel für den Spielplatz.",
      "B: Einverstanden. Dann machen wir es so!",
    ]),
    writing: [
      {
        prompt: "In einem Forum steht die Frage: „Kauft ihr lieber online oder im Geschäft?“ Schreib einen Beitrag", min: 80, max: 110,
        points: ["Wo kaufst du was?", "Welche Vorteile hat der Einkauf im Internet?", "Welche Nachteile siehst du?", "Was ist deine Meinung zu kleinen Geschäften?"],
        model: "Ich kaufe beides, aber es kommt auf das Produkt an. Bücher und Technik bestelle ich meistens online, weil ich dort die Preise schnell vergleichen kann. Außerdem wird alles direkt nach Hause geliefert. Das ist praktisch, wenn man viel arbeitet. Ein Nachteil ist, dass man Kleidung und Schuhe nicht anprobieren kann. Viele Leute schicken deshalb einen Teil zurück, und das ist schlecht für die Umwelt. Meiner Meinung nach sollten wir die kleinen Geschäfte in unserer Stadt unterstützen. Dort bekommt man eine gute Beratung, und ohne sie wäre die Innenstadt leer.",
      },
      {
        prompt: "Deine Freundin Jana schreibt: „Ich brauche dringend ein neues Fahrrad, aber ich habe nicht viel Geld. Hast du eine Idee?“ Antworte Jana", min: 80, max: 110,
        points: ["Sag, wo man günstige Fahrräder findet.", "Erklär, worauf sie achten soll.", "Erzähl von deinem eigenen Fahrrad.", "Schlag vor, zusammen eins zu suchen."],
        model: "Liebe Jana,\nkauf auf keinen Fall sofort ein neues Fahrrad! Im Kulturzentrum gibt es jeden Monat einen Markt für gebrauchte Räder, die oft nur 80 bis 150 Euro kosten. Achte darauf, dass die Bremsen und das Licht funktionieren, und mach unbedingt eine Probefahrt. Ich habe mein blaues Fahrrad vor drei Jahren auch dort gekauft. Es ist nicht besonders schön, aber ich hatte noch nie ein Problem damit. Der nächste Markt findet am Samstag ab zehn Uhr statt. Wollen wir zusammen hingehen? Danach könnten wir in der Stadt noch einen Kaffee trinken.\nLiebe Grüße\nSam",
      },
    ],
  },
];
