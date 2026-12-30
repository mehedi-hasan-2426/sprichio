import type { Practice } from "../build.ts";
import { discuss, plan } from "./speaking.ts";

export const PRACTICE_9_10: Practice[] = [
  {
    sentences: {
      title: "Ask and answer in whole sentences", tag: "PR", hint: "Thing: wo(r)- or da(r)-. Person: preposition + wen or wem.", rule: "über die Miete → worüber · auf den Handwerker → auf wen · Ich ärgere mich darüber, dass …",
      tasks: [
        ["Fragen Sie mit *du* nach dem markierten Teil: Ich warte *auf den Handwerker*.", "Auf wen wartest du?"],
        ["Fragen Sie mit *ihr* nach dem markierten Teil: Wir sprechen *über die Miete*.", "Worüber sprecht ihr?"],
        ["Fragen Sie mit *sie* nach dem markierten Teil: Sie kümmert sich *um den Garten*.", "Worum kümmert sie sich?"],
        ["Verbinden Sie mit *darüber, dass*: Ich ärgere mich. Der Aufzug ist wieder kaputt.", "Ich ärgere mich darüber, dass der Aufzug wieder kaputt ist."],
        ["Verbinden Sie mit *darauf, dass*: Wir freuen uns. Ihr zieht bald ein.", "Wir freuen uns darauf, dass ihr bald einzieht."],
      ],
    },
    cloze: {
      title: "Kein Licht im Treppenhaus",
      text: [
        "Sehr geehrte Damen und Herren,",
        "ich wohne seit drei Jahren {1} zweiten Stock der Gartenstraße 8 und bin eigentlich sehr zufrieden. Heute schreibe ich Ihnen, {2} es im Haus ein Problem gibt.",
        "Seit zwei Wochen {3} das Licht im Treppenhaus nicht. Am Abend ist es dort so dunkel, dass eine Nachbarin fast {4} wäre. Der Hausmeister wurde schon zweimal {5} informiert, aber bis heute ist nichts passiert.",
        "Ich bitte Sie, {6} schnell wie möglich einen Elektriker zu schicken. Außerdem möchte ich wissen, an {7} ich mich in solchen Fällen am Wochenende wenden kann.",
        "Vielen Dank für Ihre {8}.",
        "Mit freundlichen Grüßen\nNadja Brunner",
      ],
      gaps: [
        ["im", "am", "in", "in + dem = im zweiten Stock."],
        ["weil", "denn", "obwohl", "It gives the reason and the verb is at the end: weil. After denn the verb would be in position 2."],
        ["funktioniert", "funktionieren", "funktioniere", "The subject is das Licht, singular."],
        ["gestürzt", "stürzen", "stürzte", "fast … wäre needs the participle: she nearly fell."],
        ["darüber", "dafür", "darauf", "informieren über → darüber."],
        ["so", "als", "wie", "so schnell wie möglich is a fixed phrase."],
        ["wen", "wer", "wem", "sich wenden an + accusative, and it is a person: an wen."],
        ["Hilfe", "hilft", "geholfen", "After Ihre you need a noun: die Hilfe."],
      ],
    },
    words: [
      ["Vor dem Einzug mussten wir eine ___ von 1800 Euro bezahlen. (deposit)", "Kaution"],
      ["Das Zimmer ist schon ___: Es gibt ein Bett, einen Schrank und einen Tisch. (furnished)", "möbliert"],
      ["Die Wohnung ist klein, aber die ___ ist perfekt: mitten im Zentrum. (location)", "Lage"],
      ["Wenn die Heizung kaputt ist, rufen wir den ___. (caretaker)", "Hausmeister"],
      ["Bevor wir einziehen, müssen die Räume ___ werden. (renovated)", "renoviert"],
      ["Der neue ___ liegt bereit. Sie müssen ihn nur noch unterschreiben. (tenancy agreement)", "Mietvertrag"],
    ],
    reading: {
      title: "Stadt oder Land?",
      text: [
        "Wo lebt es sich besser? Vier Leserinnen und Leser erzählen.",
        "Svenja, 33: Vor zwei Jahren sind wir aufs Land gezogen, weil wir uns in der Stadt keine größere Wohnung leisten konnten. Jetzt haben wir einen Garten, und die Kinder sind den ganzen Tag draußen. Womit ich nicht gerechnet hatte: Ohne Auto geht hier nichts. Der Bus fährt nur dreimal am Tag.",
        "Detlef, 67: Mein Leben lang habe ich im Dorf gewohnt. Nach dem Tod meiner Frau habe ich das große Haus verkauft und mir eine kleine Wohnung in der Stadt gesucht. Arzt, Apotheke und Supermarkt sind gleich um die Ecke. An den Lärm musste ich mich erst gewöhnen, aber bereut habe ich es nie.",
        "Kim, 25: Ich wohne in einer Wohngemeinschaft mitten im Zentrum. Mein Zimmer ist winzig und teuer. Dafür bin ich in fünf Minuten an der Uni und kann jeden Abend etwas unternehmen. Wenn ich einmal Kinder habe, denke ich vielleicht anders darüber.",
        "Robert, 44: Ich arbeite drei Tage pro Woche zu Hause, deshalb spielt die Entfernung zum Büro für mich kaum noch eine Rolle. Im Dorf kennt jeder jeden. Das ist schön, wenn man Hilfe braucht. Manchmal wünsche ich mir aber, dass nicht alle wissen, wann ich Besuch habe.",
      ],
      tasks: [
        ["Wer ist aus finanziellen Gründen umgezogen?", "Svenja", "Detlef", "Robert", "weil wir uns in der Stadt keine größere Wohnung leisten konnten"],
        ["Wer findet es praktisch, dass alles Wichtige in der Nähe ist, seit er oder sie älter ist?", "Detlef", "Robert", "Svenja", "Arzt, Apotheke und Supermarkt sind gleich um die Ecke."],
        ["Wer kann sich vorstellen, später woanders zu wohnen?", "Kim", "Detlef", "Robert", "Wenn ich einmal Kinder habe, denke ich vielleicht anders darüber."],
        ["Wen stört es, dass die Nachbarn zu viel wissen?", "Robert", "Svenja", "Kim", "dass nicht alle wissen, wann ich Besuch habe"],
        ["Was hat Svenja am Leben auf dem Land überrascht?", "Man braucht unbedingt ein Auto.", "Die Mieten sind sehr hoch.", "Die Kinder langweilen sich.", "Ohne Auto geht hier nichts."],
      ],
    },
    speaking: discuss("Haustiere in der Mietwohnung", [
      "Marlies, 60, Vermieterin: „Ich möchte keine Hunde in meinen Wohnungen. Sie machen Lärm und Schmutz, und am Ende beschweren sich die anderen Mieter bei mir.“",
      "Dominik, 38, Mieter: „Ein Haustier gehört für viele zur Familie. Wenn der Besitzer Rücksicht nimmt, gibt es keine Probleme. Mein Hund hat noch nie jemanden gestört.“",
    ], "In den Texten geht es um Haustiere in der Mietwohnung. Marlies ist dagegen, weil sie Angst vor Lärm und Schmutz hat. Dominik sieht das anders: Für ihn gehört der Hund zur Familie. Ich finde, man sollte Haustiere nicht einfach verbieten. Es kommt aber auf das Tier und auf die Wohnung an. Ein großer Hund in einem kleinen Zimmer ist keine gute Idee. Bei uns im Haus gibt es zwei Katzen, und darüber hat sich noch niemand beschwert. Wie sehen Sie das?"),
    writing: [
      {
        prompt: "Dein Freund Hamid schreibt: „Ich bekomme eine Stelle in deiner Stadt und suche eine Wohnung. Kannst du mir helfen?“ Antworte Hamid", min: 80, max: 110,
        points: ["Freu dich mit ihm.", "Empfiehl einen Stadtteil und sag, warum.", "Erklär, wie man eine Wohnung findet.", "Biete ihm an, am Anfang bei dir zu wohnen."],
        model: "Lieber Hamid,\nherzlichen Glückwunsch zur neuen Stelle! Es ist toll, dass du bald hier wohnst. Ich würde dir den Stadtteil Nordpark empfehlen. Dort sind die Mieten noch nicht so hoch, und die Straßenbahn fährt direkt ins Zentrum. Am besten suchst du online und fragst auch deine neuen Kollegen. Viele Wohnungen werden nämlich nie in einer Anzeige angeboten. Du brauchst meistens einen Nachweis über dein Gehalt und eine Kaution. Das kann ein paar Wochen dauern. Wenn du möchtest, kannst du am Anfang gern bei mir wohnen. Mein Gästezimmer ist klein, aber gemütlich.\nBis bald\nSam",
      },
      {
        prompt: "Dein neuer Nachbar, Herr Franke, hört nachts oft laute Musik. Schreib ihm einen freundlichen Brief", min: 80, max: 110,
        points: ["Stell dich vor.", "Beschreib das Problem.", "Erklär, warum du Ruhe brauchst.", "Schlag eine Lösung vor."],
        model: "Sehr geehrter Herr Franke,\nherzlich willkommen in unserem Haus! Ich heiße Sam Novak und wohne direkt unter Ihnen. Ich schreibe Ihnen, weil ich nachts oft Ihre Musik höre, manchmal bis ein Uhr. Wahrscheinlich wissen Sie gar nicht, wie dünn die Wände hier sind. Ich arbeite im Krankenhaus und muss meistens schon um fünf Uhr aufstehen. Deshalb brauche ich meinen Schlaf. Könnten Sie die Musik bitte ab 22 Uhr leiser machen oder Kopfhörer benutzen? Kommen Sie doch am Wochenende auf einen Kaffee vorbei, dann können wir in Ruhe darüber sprechen.\nMit freundlichen Grüßen\nSam Novak",
      },
    ],
  },
  {
    sentences: {
      title: "Give advice and make wishes", tag: "VF", hint: "Advice: sollte or würde. The infinitive goes to the end.", rule: "Du solltest mehr schlafen. · An deiner Stelle würde ich … · Wenn ich Zeit hätte, würde ich …",
      tasks: [
        ["Geben Sie einem Freund einen Rat mit *sollte*: mehr schlafen", "Du solltest mehr schlafen."],
        ["Geben Sie einen Rat. Beginnen Sie mit *an deiner Stelle*: zum Arzt gehen", "An deiner Stelle würde ich zum Arzt gehen."],
        ["Schreiben Sie einen Wunsch mit *ich hätte gern*: mehr Zeit für Sport", "Ich hätte gern mehr Zeit für Sport."],
        ["Schreiben Sie im Konjunktiv II. Beginnen Sie mit *wenn*: Ich habe Zeit. Ich mache einen Rückenkurs.", "Wenn ich Zeit hätte, würde ich einen Rückenkurs machen."],
        ["Fragen Sie höflich mit *könnten*: Geben Sie mir einen Termin!", "Könnten Sie mir einen Termin geben?|Könnten Sie mir bitte einen Termin geben?"],
      ],
    },
    cloze: {
      title: "Sorgen um einen Freund",
      text: [
        "Lieber Jakob,",
        "deine Nachricht hat mir Sorgen gemacht. Du schreibst, dass du {1} Wochen schlecht schläfst und oft Kopfschmerzen hast. An deiner {2} würde ich nicht länger warten und einen Termin beim Arzt {3}.",
        "Vielleicht arbeitest du einfach zu viel. Du {4} abends früher Feierabend machen und das Handy ausschalten. Es {5} auch gut, wenn du dich mehr bewegen würdest. Mir hat ein Spaziergang nach {6} Arbeit immer geholfen.",
        "Wenn du möchtest, {7} ich dich zum Arzt begleiten. Sag mir einfach Bescheid, {8} du etwas brauchst!",
        "Gute Besserung\nHenrik",
      ],
      gaps: [
        ["seit", "vor", "für", "It started in the past and is still going on: seit."],
        ["Stelle", "Platz", "Ort", "An deiner Stelle = if I were you."],
        ["vereinbaren", "vereinbart", "zu vereinbaren", "würde + infinitive without zu."],
        ["solltest", "sollten", "sollte", "The subject is du: du solltest."],
        ["wäre", "hätte", "würde", "es wäre gut = it would be good."],
        ["der", "die", "dem", "nach + dative; die Arbeit is feminine: nach der Arbeit."],
        ["könnte", "konnte", "gekonnt", "A friendly offer uses the Konjunktiv II with umlaut: könnte."],
        ["wenn", "als", "damit", "A condition for the future: wenn."],
      ],
    },
    words: [
      ["Bleib lieber zu Hause! Die Grippe ist sehr ___. (contagious)", "ansteckend"],
      ["Für den Hautarzt brauchen Sie eine ___ von Ihrem Hausarzt. (referral)", "Überweisung"],
      ["Viel Obst und Gemüse gehören zu einer gesunden ___. (diet)", "Ernährung"],
      ["Der Arzt hat mein Knie gründlich ___. (examined)", "untersucht"],
      ["Mit der ___ am Fuß darf er drei Wochen nicht Fußball spielen. (injury)", "Verletzung"],
      ["Im ___ rufen Sie bitte sofort die 112 an. (emergency)", "Notfall"],
    ],
    reading: {
      title: "Was stimmt beim Thema Schlaf?",
      text: [
        "Rund ums Schlafen gibt es viele Meinungen. Die Ärztin Leonie Haas erklärt, was davon stimmt.",
        "„Jeder braucht acht Stunden Schlaf.“ Das ist so nicht richtig. Die meisten Erwachsenen brauchen zwischen sieben und neun Stunden, manche kommen auch mit etwas weniger aus. Wichtiger als die Zahl ist, wie man sich am Tag fühlt.",
        "„Am Wochenende kann ich den Schlaf nachholen.“ Nur zum Teil. Wer am Samstag eine Stunde länger schläft, macht nichts falsch. Wer aber bis mittags im Bett bleibt, kann am Sonntagabend oft nicht einschlafen und beginnt die Woche müde.",
        "„Ein Glas Wein hilft beim Einschlafen.“ Viele werden davon tatsächlich schneller müde. Man schläft danach aber unruhiger und wacht häufiger auf. Haas empfiehlt es deshalb nicht.",
        "„Wer nachts wach liegt, sollte im Bett bleiben.“ Auch das ist falsch. Nach ungefähr zwanzig Minuten sollte man lieber aufstehen, in einem anderen Zimmer bei wenig Licht etwas Ruhiges machen und erst wieder ins Bett gehen, wenn man müde ist. Auf die Uhr sollte man dabei nicht schauen.",
        "Wer länger als einen Monat schlecht schläft und darunter leidet, sollte mit seinem Hausarzt sprechen. Schlaftabletten sind dabei nicht die erste Lösung. Oft hilft es schon, die eigenen Gewohnheiten zu ändern.",
      ],
      tasks: [
        ["Wie viel Schlaf braucht man nach Meinung der Ärztin?", "Das ist nicht bei allen Menschen gleich.", "Jeder braucht genau acht Stunden.", "Man braucht mindestens neun Stunden.", "Wichtiger als die Zahl ist, wie man sich am Tag fühlt."],
        ["Was passiert, wenn man am Wochenende sehr lange schläft?", "Man schläft am Sonntagabend schlecht ein.", "Man ist die ganze Woche fit.", "Man bekommt Kopfschmerzen.", "kann am Sonntagabend oft nicht einschlafen"],
        ["Was sagt sie über Wein am Abend?", "Der Schlaf wird dadurch schlechter.", "Ein Glas ist gesund.", "Man bleibt davon länger wach.", "Man schläft danach aber unruhiger und wacht häufiger auf."],
        ["Was soll man tun, wenn man nachts lange wach ist?", "das Schlafzimmer für eine Weile verlassen", "ruhig im Bett liegen bleiben", "jede Stunde auf die Uhr sehen", "Nach ungefähr zwanzig Minuten sollte man lieber aufstehen, in einem anderen Zimmer"],
        ["Wann sollte man zum Arzt gehen?", "wenn das Problem viele Wochen dauert", "nach der ersten schlechten Nacht", "wenn man am Wochenende müde ist", "Wer länger als einen Monat schlecht schläft und darunter leidet, sollte mit seinem Hausarzt sprechen."],
      ],
    },
    speaking: plan("Gesundheitstag in der Firma", "Ihre Firma möchte einen Gesundheitstag für alle Mitarbeiter organisieren.", ["Welche Angebote?", "Wann und wo?", "Wen laden wir ein?", "Essen und Getränke", "Wie informieren wir die Kollegen?"], [
      "A: Ich schlage vor, dass wir einen Rückenkurs anbieten. Viele sitzen den ganzen Tag.",
      "B: Gute Idee. Wir könnten auch jemanden von der Krankenkasse einladen, der etwas über Ernährung erzählt.",
      "A: Einverstanden. Wann soll der Tag stattfinden? Wie wäre es an einem Mittwoch?",
      "B: Mittwochs haben wir immer Besprechungen. Ich finde es besser, wenn wir einen Freitag nehmen.",
      "A: Gut, dann am Freitag von zehn bis vierzehn Uhr in der Kantine. Und was essen wir?",
      "B: Die Kantine könnte Salate und Suppe machen. Könntest du dich darum kümmern?",
      "A: Ja, gern. Und du schreibst die E-Mail an alle Kollegen?",
      "B: Das mache ich. Dann machen wir es so!",
    ]),
    writing: [
      {
        prompt: "Deine Freundin Klara schreibt: „Ich sitze den ganzen Tag im Büro und habe ständig Rückenschmerzen. Was machst du, um fit zu bleiben?“ Antworte Klara", min: 80, max: 110,
        points: ["Zeig Verständnis.", "Erzähl, was du für deine Gesundheit tust.", "Gib ihr zwei Ratschläge.", "Schlag etwas Gemeinsames vor."],
        model: "Liebe Klara,\ndas tut mir leid, Rückenschmerzen sind wirklich unangenehm. Mir ging es letztes Jahr genauso. Seitdem gehe ich zweimal pro Woche schwimmen und fahre mit dem Fahrrad zur Arbeit. Du solltest jede Stunde kurz aufstehen und dich bewegen, zum Beispiel beim Telefonieren. An deiner Stelle würde ich außerdem die Krankenkasse fragen, ob sie einen Rückenkurs bezahlt. Falls die Schmerzen nicht besser werden, geh bitte zum Arzt. Hättest du Lust, am Dienstag mit mir schwimmen zu gehen? Danach könnten wir zusammen etwas Gesundes kochen.\nGute Besserung und liebe Grüße\nSam",
      },
      {
        prompt: "Du hast einen Arzttermin, kannst aber nicht kommen. Schreib eine kurze E-Mail an die Praxis", min: 40, max: 60,
        points: ["Sag den Termin ab.", "Erklär den Grund.", "Bitte um einen neuen Termin."],
        model: "Sehr geehrte Damen und Herren,\nam Donnerstag, dem 8. Mai, habe ich um 9 Uhr einen Termin bei Ihnen. Leider muss ich ihn absagen, weil ich an diesem Tag für einen Kollegen arbeiten muss. Könnten Sie mir bitte einen neuen Termin geben? Ab dem 12. Mai habe ich nachmittags immer Zeit.\nVielen Dank für Ihr Verständnis.\nMit freundlichen Grüßen\nSam Novak",
      },
    ],
  },
];
