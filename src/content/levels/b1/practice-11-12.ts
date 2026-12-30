import type { Practice } from "../build.ts";
import { discuss, plan } from "./speaking.ts";

export const PRACTICE_11_12: Practice[] = [
  {
    sentences: {
      title: "Join the sentences", tag: "KA", hint: "Take the preposition with you: mit ihr → mit der. Then send the verb to the end.", rule: "die Freundin, mit der ich telefoniere · die Kollegen, auf die ich mich verlasse",
      tasks: [
        ["Verbinden Sie mit einem Relativsatz: Das ist die Freundin. Ich telefoniere jeden Tag mit ihr.", "Das ist die Freundin, mit der ich jeden Tag telefoniere."],
        ["Verbinden Sie mit einem Relativsatz: Kennst du den Mann? Sie hat sich in ihn verliebt.", "Kennst du den Mann, in den sie sich verliebt hat?"],
        ["Verbinden Sie mit einem Relativsatz: Das sind die Kollegen. Ich kann mich auf sie verlassen.", "Das sind die Kollegen, auf die ich mich verlassen kann."],
        ["Ordnen Sie. Beginnen Sie mit *wir*: haben / vor drei Jahren / uns / kennengelernt / im Urlaub", "Wir haben uns vor drei Jahren im Urlaub kennengelernt."],
        ["Schreiben Sie im Perfekt: Sie streiten sich über das Geld.", "Sie haben sich über das Geld gestritten."],
      ],
    },
    cloze: {
      title: "Neuigkeiten aus der Familie",
      text: [
        "Liebe Tante Hanna,",
        "vielen Dank für das schöne Paket! Die Kinder haben {1} sehr darüber gefreut. Emil möchte das Buch, aus {2} du früher immer vorgelesen hast, jetzt jeden Abend hören.",
        "Bei uns gibt es Neuigkeiten: Meine Schwester hat sich verlobt! Ihren Freund hat sie {3} einem Tanzkurs kennengelernt. Er ist ein Mensch, {4} man sich sofort wohlfühlt. Die beiden verstehen {5} wirklich gut und wollen {6} nächsten Sommer heiraten.",
        "Ich wünsche {7}, dass du auch zur Hochzeit kommst. Du gehörst doch {8} Familie!",
        "Deine Leonie",
      ],
      gaps: [
        ["sich", "ihnen", "uns", "sich freuen; the subject is die Kinder: sie haben sich gefreut."],
        ["dem", "das", "den", "aus + dative; das Buch is neuter: aus dem."],
        ["in", "zu", "nach", "You meet someone in einem Kurs."],
        ["bei dem", "bei den", "bei der", "bei + dative; der Mensch is masculine: bei dem."],
        ["sich", "sie", "ihnen", "sich verstehen = to get on: die beiden verstehen sich."],
        ["im", "am", "um", "Seasons take im: im nächsten Sommer."],
        ["mir", "mich", "sich", "sich etwas wünschen: the person is in the dative, ich wünsche mir."],
        ["zur", "zum", "ins", "gehören zu + dative; die Familie is feminine: zur."],
      ],
    },
    words: [
      ["Meine Schwester hat im Mai ___. (got married)", "geheiratet"],
      ["Ich habe drei ___: zwei Brüder und eine Schwester. (siblings)", "Geschwister"],
      ["Meine Oma hilft mir immer. Auf sie kann ich mich ___. (rely)", "verlassen"],
      ["Nach dem Streit haben sie sich schnell wieder ___. (made up)", "versöhnt"],
      ["Nach der Geburt hat mein Mann ein Jahr ___ genommen. (parental leave)", "Elternzeit"],
      ["Ich habe ein gutes ___ zu meinen Schwiegereltern. (relationship, terms)", "Verhältnis"],
    ],
    reading: {
      title: "Freundschaft auf Distanz",
      text: [
        "Als Meike und Samira zehn Jahre alt waren, wohnten sie in derselben Straße in Kassel. Sie gingen zusammen zur Schule, stritten sich oft und versöhnten sich immer wieder. Heute sind beide 36. Meike lebt noch in Kassel, Samira arbeitet als Ingenieurin in Kanada. Ihre Freundschaft hat trotzdem gehalten.",
        "Einfach war das nicht. Nachdem Samira ausgewandert war, telefonierten sie zuerst jede Woche. Doch wegen der Zeitverschiebung wurde es immer komplizierter, und als Meike ihr erstes Kind bekam, hörten sie fast ein Jahr lang kaum voneinander. „Ich dachte, Samira interessiert sich nicht mehr für mein Leben“, sagt Meike. Samira hatte jedoch das Gefühl, dass sie nur störte.",
        "Erst bei einem Besuch in Deutschland sprachen sie offen darüber. Seitdem haben sie eine feste Regel: Jeden Sonntag schickt eine von beiden eine Sprachnachricht, in der sie von ihrer Woche erzählt. Die andere muss nicht sofort antworten. „Das nimmt uns den Druck“, erklärt Samira.",
        "Einmal im Jahr treffen sie sich für ein paar Tage, jedes Mal an einem anderen Ort. Männer und Kinder bleiben zu Hause. „Viele Freunde, mit denen ich früher jeden Tag zusammen war, habe ich verloren, obwohl sie ganz in der Nähe wohnen“, meint Meike. „Es kommt also nicht auf die Kilometer an.“",
      ],
      tasks: [
        ["Woher kennen sich Meike und Samira?", "aus ihrer Kindheit", "von der Arbeit", "aus einem Urlaub", "Als Meike und Samira zehn Jahre alt waren, wohnten sie in derselben Straße in Kassel."],
        ["Warum hatten sie eine Zeit lang wenig Kontakt?", "Jede glaubte, dass die andere kein Interesse hat.", "Sie hatten sich über Geld gestritten.", "Meike war in eine andere Stadt gezogen.", "Samira hatte jedoch das Gefühl, dass sie nur störte."],
        ["Welche Regel haben sie heute?", "Einmal pro Woche erzählt eine in einer Nachricht von sich.", "Sie telefonieren jeden Abend.", "Auf Nachrichten muss man sofort antworten.", "Jeden Sonntag schickt eine von beiden eine Sprachnachricht"],
        ["Wie verbringen sie ihre gemeinsamen Tage?", "zu zweit an verschiedenen Orten", "mit ihren Familien in Kassel", "immer bei Samira in Kanada", "jedes Mal an einem anderen Ort"],
        ["Was möchte Meike am Ende sagen?", "Eine Freundschaft kann auch über große Entfernung halten.", "Freunde sollten in der Nähe wohnen.", "Alte Freundschaften gehen nie kaputt.", "Es kommt also nicht auf die Kilometer an."],
      ],
    },
    speaking: discuss("Zusammen mit den Großeltern wohnen?", [
      "Fatma, 41, Bürokauffrau: „Meine Mutter wohnt bei uns. Sie hilft mit den Kindern, und wir kümmern uns um sie. So ist niemand allein.“",
      "Oliver, 47, Busfahrer: „Ich liebe meine Eltern, aber zusammenwohnen möchte ich nicht. Jeder braucht seine Ruhe. Wir besuchen uns jeden Sonntag, das reicht.“",
    ], "In den Texten geht es darum, ob mehrere Generationen zusammen wohnen sollten. Fatma findet das gut, weil sich alle gegenseitig helfen. Oliver ist anderer Meinung: Er braucht seine Ruhe und besucht seine Eltern lieber. In meiner Familie haben wir lange mit den Großeltern gewohnt. Das war schön, denn mein Opa hat mir viele Geschichten erzählt. Aber es gab auch Streit, zum Beispiel über die Erziehung. Ich glaube, dass es gut funktioniert, wenn jeder sein eigenes Zimmer hat. Wie sehen Sie das?"),
    writing: [
      {
        prompt: "Dein Sohn geht in die Grundschule. Du kannst nicht zum Elternabend kommen. Schreib an die Lehrerin, Frau Kurz", min: 80, max: 110,
        points: ["Erklär, warum du nicht kommen kannst.", "Frag nach den wichtigsten Themen.", "Erzähl, wie es deinem Sohn in der Schule gefällt.", "Bitte um ein Gespräch."],
        model: "Sehr geehrte Frau Kurz,\nleider kann ich am Dienstag nicht zum Elternabend kommen. Ich arbeite diese Woche in der Spätschicht und konnte mit niemandem tauschen. Könnten Sie mir bitte mitteilen, welche Themen besprochen werden? Besonders interessiert mich die Klassenfahrt, auf die sich Milan schon sehr freut. In der Schule gefällt es ihm gut, und er hat schnell Freunde gefunden. Beim Lesen braucht er allerdings noch Hilfe. Darüber würde ich gern einmal persönlich mit Ihnen sprechen. Nächste Woche habe ich vormittags immer Zeit. Welcher Tag passt Ihnen am besten?\nMit freundlichen Grüßen\nSam Novak",
      },
      {
        prompt: "Dein Cousin Ilyas schreibt: „Oma wird im Herbst 80. Sollen wir etwas Besonderes für sie machen?“ Antworte Ilyas", min: 80, max: 110,
        points: ["Sag, wie du die Idee findest.", "Schlag eine Feier oder einen Ausflug vor.", "Überleg, wen ihr einladen wollt.", "Schlag vor, wer was macht."],
        model: "Lieber Ilyas,\ndas ist eine wunderbare Idee! Oma hat so viel für uns getan, deshalb sollten wir unbedingt etwas Besonderes organisieren. Eine große Feier im Restaurant ist ihr wahrscheinlich zu laut. Wie wäre es mit einem Nachmittag im Garten von Tante Selma, bei dem die ganze Familie zusammenkommt? Außerdem könnten wir ihre beste Freundin einladen, mit der sie früher immer verreist ist. Ich sammle alte Fotos und mache daraus ein Album. Könntest du dich um die Einladungen kümmern? Die anderen fragen wir, ob sie etwas kochen. Ruf mich am Wochenende an, dann besprechen wir alles.\nViele Grüße\nSam",
      },
    ],
  },
  {
    sentences: {
      title: "Rewrite the sentences", tag: "VF", hint: "Leave out man. Modal in position 2, participle + werden at the end. Future: werden + infinitive.", rule: "Man muss den Müll trennen. → Der Müll muss getrennt werden.",
      tasks: [
        ["Schreiben Sie im Passiv: Man muss den Müll trennen.", "Der Müll muss getrennt werden."],
        ["Schreiben Sie im Passiv. Beginnen Sie mit *hier*: Man darf hier nicht parken.", "Hier darf nicht geparkt werden."],
        ["Schreiben Sie im Passiv: Man sollte mehr Bäume pflanzen.", "Mehr Bäume sollten gepflanzt werden.|Es sollten mehr Bäume gepflanzt werden."],
        ["Schreiben Sie im Futur I: Die Stadt baut neue Radwege.", "Die Stadt wird neue Radwege bauen."],
        ["Schreiben Sie im Futur I: Wir verbrauchen weniger Strom.", "Wir werden weniger Strom verbrauchen."],
      ],
    },
    cloze: {
      title: "Brief an den Bürgermeister",
      text: [
        "Sehr geehrter Herr Bürgermeister,",
        "ich wohne mit {1} Familie in der Schulstraße. Jeden Morgen fahren dort sehr viele Autos, {2} die Straße direkt zur Autobahn führt. Für die Kinder, {3} zu Fuß zur Schule gehen, ist das gefährlich.",
        "Meiner Meinung {4} muss hier dringend etwas geändert {5}. In anderen Städten gibt es vor Schulen eine Zone, in der man nur 30 {6} darf. Außerdem könnte ein Zebrastreifen helfen.",
        "Viele Eltern denken genauso {7} ich. Wir würden uns freuen, wenn Sie {8} zu einem Gespräch einladen würden.",
        "Mit freundlichen Grüßen\nMiguel Santos",
      ],
      gaps: [
        ["meiner", "meine", "meinen", "mit + dative; die Familie is feminine: mit meiner."],
        ["weil", "deshalb", "obwohl", "It gives the reason and the verb is at the end."],
        ["die", "denen", "der", "Relative pronoun for die Kinder, subject of the clause: die."],
        ["nach", "für", "zu", "Meiner Meinung nach is a fixed phrase."],
        ["werden", "worden", "wird", "Passive with a modal: muss … geändert werden."],
        ["fahren", "gefahren", "zu fahren", "darf + infinitive without zu."],
        ["wie", "als", "so", "genauso … wie for things that are the same."],
        ["uns", "wir", "unser", "The people invited are the object: wenn Sie uns einladen."],
      ],
    },
    words: [
      ["Wer mit eigener Tasche einkauft, kann viel Müll ___. (avoid)", "vermeiden"],
      ["Wind und Sonne sind ___ Energien. (renewable)", "erneuerbare"],
      ["Sie bekommt kein Geld dafür, sie arbeitet ___. (as a volunteer)", "ehrenamtlich|freiwillig"],
      ["Bus und Bahn sind öffentliche ___. (means of transport)", "Verkehrsmittel"],
      ["Für dieses Problem müssen wir gemeinsam eine ___ finden. (solution)", "Lösung"],
      ["Mit 18 Jahren darf man in Deutschland den Bundestag ___. (elect)", "wählen"],
    ],
    reading: {
      title: "Autofreier Sonntag: gute Idee?",
      text: [
        "In der Innenstadt sollen ab Mai an jedem ersten Sonntag im Monat keine Autos mehr fahren dürfen. Der Vorschlag wird zurzeit diskutiert. Das schreiben Bürgerinnen und Bürger:",
        "Anneliese Kröger: Endlich! Die Luft wird besser, und auf der Hauptstraße können Kinder spielen. Ich erinnere mich noch gut an die autofreien Sonntage 1973. Damals bin ich mit Rollschuhen mitten auf der Straße gefahren. Solche Tage sollten viel öfter stattfinden.",
        "Cem Aksoy: Grundsätzlich finde ich den Plan gut. Allerdings muss vorher geklärt werden, wie alte und kranke Menschen zum Arzt oder zu ihren Verwandten kommen. Wenn an diesen Tagen mehr Busse eingesetzt werden, bin ich dafür.",
        "Birgit Lohmann: Mein Café liegt mitten im Zentrum. Viele Gäste kommen sonntags mit dem Auto aus den Dörfern. Wenn sie wegbleiben, verliere ich einen meiner besten Tage. Mit uns Geschäftsleuten hat niemand gesprochen, und darüber ärgere ich mich am meisten.",
        "Felix Brandt: Zwölf Sonntage im Jahr ändern für das Klima gar nichts. Das ist nur Werbung für die Politik. Wer wirklich etwas erreichen will, muss Bus und Bahn billiger machen, und zwar jeden Tag.",
      ],
      tasks: [
        ["Wer ist ganz für den Plan?", "Anneliese Kröger", "Cem Aksoy", "Birgit Lohmann", "Solche Tage sollten viel öfter stattfinden."],
        ["Wer stimmt nur unter einer Bedingung zu?", "Cem Aksoy", "Felix Brandt", "Anneliese Kröger", "Wenn an diesen Tagen mehr Busse eingesetzt werden, bin ich dafür."],
        ["Wer hat Angst, weniger zu verdienen?", "Birgit Lohmann", "Cem Aksoy", "Felix Brandt", "Wenn sie wegbleiben, verliere ich einen meiner besten Tage."],
        ["Warum ist Felix Brandt gegen den Plan?", "Er glaubt, dass der Plan der Umwelt nicht hilft.", "Er fährt sonntags gern Auto.", "Er findet Busse unpraktisch.", "Zwölf Sonntage im Jahr ändern für das Klima gar nichts."],
        ["Was stört Birgit Lohmann am meisten?", "Die Geschäftsleute wurden nicht gefragt.", "In der Innenstadt ist es zu laut.", "Das Parken ist zu teuer.", "Mit uns Geschäftsleuten hat niemand gesprochen, und darüber ärgere ich mich am meisten."],
      ],
    },
    speaking: plan("Umwelttag im Stadtteil", "Sie möchten mit Ihren Nachbarn einen Umwelttag im Park organisieren.", ["Welche Aktionen?", "Termin und Treffpunkt", "Material: Handschuhe, Müllsäcke …", "Wie finden wir Helfer?", "Was machen wir danach?"], [
      "A: Ich schlage vor, dass wir zuerst im Park Müll sammeln und danach Blumen pflanzen.",
      "B: Das klingt gut. Wie wäre es am letzten Samstag im April?",
      "A: Da sind Ferien, und viele Familien sind nicht da. Ich finde es besser, wenn wir es im Mai machen.",
      "B: Stimmt. Dann am zehnten Mai um zehn Uhr am Spielplatz. Müssen die Handschuhe gekauft werden?",
      "A: Nein, vielleicht bekommen wir Material von der Stadt. Ich werde dort anrufen.",
      "B: Sehr gut. Ich schreibe eine Nachricht an alle Nachbarn und hänge Plakate auf.",
      "A: Und danach könnten wir zusammen grillen. Jeder bringt etwas mit.",
      "B: Einverstanden. Dann machen wir es so!",
    ]),
    writing: [
      {
        prompt: "In deiner Straße fehlt ein Radweg. Schreib einen Brief an die Stadtverwaltung", min: 80, max: 110,
        points: ["Beschreib die Situation.", "Erklär, warum sie gefährlich ist.", "Mach einen Vorschlag.", "Frag, was die Stadt plant."],
        model: "Sehr geehrte Damen und Herren,\nich wohne in der Lindenallee und fahre jeden Tag mit dem Fahrrad zur Arbeit. Leider gibt es in unserer Straße keinen Radweg. Man muss zwischen den parkenden Autos und den Lastwagen fahren. Das ist sehr gefährlich, besonders für Schulkinder. Letzte Woche ist eine Nachbarin gestürzt, weil plötzlich eine Autotür geöffnet wurde. Meiner Meinung nach könnte auf einer Seite das Parken verboten werden. Dann hätte man genug Platz für einen sicheren Radweg. Können Sie mir bitte mitteilen, ob in den nächsten Jahren etwas geplant ist? Viele Anwohner würden sich darüber freuen.\nMit freundlichen Grüßen\nSam Novak",
      },
      {
        prompt: "Deine Freundin Greta schreibt: „Ich möchte im Alltag mehr für die Umwelt tun, weiß aber nicht, wo ich anfangen soll. Was machst du?“ Antworte Greta", min: 80, max: 110,
        points: ["Erzähl, was du schon machst.", "Gib ihr zwei einfache Tipps.", "Sag, was dir schwerfällt.", "Lade sie zu einer Aktion ein."],
        model: "Liebe Greta,\nich finde es super, dass du etwas ändern möchtest! Ich habe auch klein angefangen. Zuerst habe ich nur noch mit Stofftaschen eingekauft, und inzwischen fahre ich fast immer mit Bus und Bahn. Zwei Tipps für den Anfang: Schreib vor dem Einkaufen eine Liste, damit weniger Lebensmittel weggeworfen werden. Und lass kaputte Geräte reparieren, statt sofort neue zu kaufen. Schwer fällt mir, im Urlaub nicht zu fliegen, weil meine Familie so weit weg wohnt. Am Samstag wird in unserem Park Müll gesammelt. Kommst du mit? Danach trinken wir zusammen Tee.\nLiebe Grüße\nSam",
      },
    ],
  },
];
