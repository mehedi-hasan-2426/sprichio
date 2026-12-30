import type { Practice } from "../build.ts";
import { discuss, plan } from "./speaking.ts";

export const PRACTICE_5_8: Practice[] = [
  {
    sentences: {
      title: "Join the sentences", tag: "VP", hint: "Same subject: um … zu. Different subjects: damit. After wenn, falls and damit the verb goes to the end.", rule: "…, um die Prüfung zu bestehen. · …, damit du nichts vergisst.",
      tasks: [
        ["Verbinden Sie mit *um … zu*: Ich lerne jeden Tag. Ich möchte die Prüfung bestehen.", "Ich lerne jeden Tag, um die Prüfung zu bestehen."],
        ["Verbinden Sie mit *damit*: Ich schreibe alles auf. Du vergisst nichts.", "Ich schreibe alles auf, damit du nichts vergisst."],
        ["Verbinden Sie. Beginnen Sie mit *wenn*: Ich habe Zeit. Ich besuche einen Computerkurs.", "Wenn ich Zeit habe, besuche ich einen Computerkurs."],
        ["Verbinden Sie. Beginnen Sie mit *falls*: Der Kurs ist voll. Wir schreiben Sie auf die Warteliste.", "Falls der Kurs voll ist, schreiben wir Sie auf die Warteliste."],
        ["Verbinden Sie mit *um … zu*: Sie fährt früher los. Sie möchte pünktlich ankommen.", "Sie fährt früher los, um pünktlich anzukommen."],
      ],
    },
    cloze: {
      title: "Neues vom Abendkurs",
      text: [
        "Hallo Viktor,",
        "du wolltest wissen, wie mein Abendkurs läuft. Ich besuche ihn seit September, {1} später in einem Büro arbeiten zu können. Der Unterricht {2} zweimal pro Woche statt und macht mir wirklich Spaß.",
        "Unsere Lehrerin erklärt alles sehr langsam, {3} jeder mitkommt. {4} ich etwas nicht verstehe, frage ich sofort nach. Am schwierigsten {5} für mich die Grammatik. Deshalb treffe ich mich samstags mit zwei anderen Teilnehmern, mit {6} ich zusammen übe.",
        "Im Juni ist die Prüfung. Ich habe mich schon {7} angemeldet. Drück mir die Daumen, dass ich {8} bestehe!",
        "Viele Grüße\nAmina",
      ],
      gaps: [
        ["um", "damit", "weil", "Same subject and arbeiten zu können at the end: um … zu."],
        ["findet", "finden", "gefunden", "stattfinden is separable: der Unterricht findet … statt."],
        ["damit", "um", "denn", "Different subjects (Lehrerin, jeder): damit. After denn the verb would be in position 2."],
        ["Wenn", "Als", "Ob", "It happens again and again: wenn. Als is for one time in the past."],
        ["ist", "sind", "hat", "The subject is die Grammatik, singular."],
        ["denen", "den", "die", "mit + dative plural of the relative pronoun: denen."],
        ["dafür", "davon", "darauf", "sich anmelden für → dafür."],
        ["sie", "ihn", "es", "die Prüfung is feminine: sie."],
      ],
    },
    words: [
      ["Bei diesem Lärm kann ich mich nicht ___. (concentrate)", "konzentrieren"],
      ["Das Gedicht musste ich ___ lernen. (by heart)", "auswendig"],
      ["Du sprichst schon viel besser! Du machst große ___. (progress, plural in German)", "Fortschritte"],
      ["Er hat zu wenig gelernt und ist ___. (failed the exam)", "durchgefallen"],
      ["Die ___ für den Kurs beträgt 120 Euro. (fee)", "Gebühr|Kursgebühr"],
      ["Mein ___ ist es, nächstes Jahr eine Ausbildung zu beginnen. (goal)", "Ziel"],
    ],
    reading: {
      title: "Vergessen ist normal",
      text: [
        "Kennen Sie das? Am Montag lernen Sie zwanzig neue Wörter, und am Mittwoch wissen Sie nur noch fünf. Viele Erwachsene denken dann, dass sie zu alt zum Lernen sind. Das stimmt nicht, sagt die Lernberaterin Monika Seidel. „Das passiert jedem. Das Gehirn behält nur, was es mehrmals braucht.“",
        "Wer am Abend vor der Prüfung drei Stunden lernt, hat am nächsten Tag vielleicht Glück. Nach einer Woche ist aber fast alles wieder weg. Besser sind viele kurze Wiederholungen. Seidel empfiehlt, neue Wörter nach einem Tag, nach drei Tagen und nach einer Woche noch einmal anzusehen. Zehn Minuten sind dafür genug.",
        "Wichtig ist auch, wie man wiederholt. Eine Liste immer wieder durchzulesen, hilft wenig, weil alles bekannt aussieht. Man sollte die Antwort zuerst verdecken und selbst danach suchen. Das ist anstrengend, aber gerade diese Anstrengung macht das Gedächtnis stärker. Fehler gehören dazu.",
        "Außerdem rät die Expertin, Wörter nie allein zu lernen. Wer zum Beispiel „Entscheidung“ lernt, sollte gleich „eine Entscheidung treffen“ notieren und einen Satz aus dem eigenen Leben dazu schreiben. Und schließlich: Schlafen Sie genug! In der Nacht ordnet das Gehirn, was es am Tag gelernt hat. Wer bis zwei Uhr morgens am Schreibtisch sitzt, macht es sich also unnötig schwer.",
      ],
      tasks: [
        ["Was sagt Monika Seidel über Erwachsene, die viel vergessen?", "Das hat nichts mit dem Alter zu tun.", "Sie sollten längere Listen lernen.", "Sie sind zu alt zum Lernen.", "Das passiert jedem."],
        ["Wie sollte man neue Wörter wiederholen?", "kurz und an mehreren Tagen", "einmal, aber sehr lange", "nur am Abend vor der Prüfung", "Besser sind viele kurze Wiederholungen."],
        ["Warum hilft es wenig, eine Liste nur zu lesen?", "Man glaubt, dass man die Wörter schon kann.", "Es ist zu anstrengend.", "Man macht dabei viele Fehler.", "weil alles bekannt aussieht"],
        ["Was soll man zu einem neuen Wort notieren?", "einen eigenen Satz", "die Übersetzung in drei Sprachen", "das Datum", "einen Satz aus dem eigenen Leben dazu schreiben"],
        ["Welcher Titel passt auch zu diesem Text?", "So bleibt Gelerntes im Kopf", "Warum Kinder besser lernen", "Nie wieder Prüfungen", "Das Gehirn behält nur, was es mehrmals braucht."],
      ],
    },
    speaking: discuss("Lernen im Kurs oder online?", [
      "Renate, 62, Rentnerin: „Ich lerne am liebsten in einem Kurs. Dort treffe ich andere Leute und muss regelmäßig hingehen. Zu Hause finde ich immer eine Ausrede.“",
      "Pavel, 31, Kellner: „Ich lerne nur online. Meine Arbeitszeiten sind jede Woche anders, deshalb passt kein Kurs. Ich entscheide selbst, wann und wie schnell ich lerne.“",
    ], "In den Texten geht es darum, ob man besser im Kurs oder online lernt. Renate ist für den Kurs, weil sie dort andere Leute trifft. Pavel lernt lieber online, denn er arbeitet immer zu anderen Zeiten. Ich finde eine Mischung am besten. Im Kurs kann ich sprechen und Fragen stellen, und zu Hause wiederhole ich die Wörter mit einer App. Ich habe die Erfahrung gemacht, dass ich allein schnell die Motivation verliere. Deshalb brauche ich eine Gruppe. Wie lernen Sie am besten?"),
    writing: [
      {
        prompt: "Im Forum einer Lernplattform fragt jemand: „Lohnt es sich, mit 50 noch einen neuen Beruf zu lernen?“ Schreib deine Meinung", min: 80, max: 110,
        points: ["Was denkst du darüber?", "Welche Vorteile haben ältere Lernende?", "Was kann schwierig sein?", "Nenn ein Beispiel."],
        model: "Meiner Meinung nach lohnt es sich auf jeden Fall. Mit 50 arbeitet man noch mehr als fünfzehn Jahre, und das ist eine lange Zeit. Ältere Lernende haben viel Erfahrung und wissen meistens genau, was sie wollen. Schwierig kann es sein, nach vielen Jahren wieder regelmäßig zu lernen. Außerdem verdient man während der Ausbildung weniger Geld, obwohl man vielleicht eine Familie hat. Meine Nachbarin ist ein gutes Beispiel: Sie war Verkäuferin und hat mit 49 eine Ausbildung zur Erzieherin angefangen. Heute sagt sie, dass es die beste Entscheidung ihres Lebens war.",
      },
      {
        prompt: "Deine Freundin Olga schreibt: „In vier Wochen habe ich meine B1-Prüfung und bin total nervös. Wie hast du dich vorbereitet?“ Antworte Olga", min: 80, max: 110,
        points: ["Beruhige Olga.", "Erzähl, wie du gelernt hast.", "Gib ihr zwei konkrete Tipps.", "Schlag ein Treffen zum Üben vor."],
        model: "Liebe Olga,\nmach dir keine Sorgen, du sprichst doch schon sehr gut Deutsch! Vor meiner Prüfung war ich auch nervös. Ich habe jeden Tag eine halbe Stunde gelernt, statt am Wochenende den ganzen Tag am Schreibtisch zu sitzen. Mein erster Tipp: Schreib jede Woche zwei E-Mails und lass sie von jemandem korrigieren. Mein zweiter Tipp: Übe mit der Uhr, damit du in der Prüfung nicht zu viel Zeit für eine Aufgabe brauchst. Sollen wir uns am Donnerstag treffen und zusammen sprechen üben? Ich bringe Kuchen mit.\nDu schaffst das!\nLiebe Grüße\nSam",
      },
    ],
  },
  {
    sentences: {
      title: "Join the sentences", tag: "VP", hint: "The connector sends its verb to the end. Then the main clause starts with its verb.", rule: "Nachdem wir gefrühstückt hatten, gingen wir … · Bevor du losfährst, musst du …",
      tasks: [
        ["Verbinden Sie. Beginnen Sie mit *nachdem*: Wir hatten gefrühstückt. Wir gingen zum Strand.", "Nachdem wir gefrühstückt hatten, gingen wir zum Strand."],
        ["Verbinden Sie. Beginnen Sie mit *bevor*: Du fährst los. Du musst tanken.", "Bevor du losfährst, musst du tanken."],
        ["Verbinden Sie. Beginnen Sie mit *während*: Er fuhr. Ich las die Karte.", "Während er fuhr, las ich die Karte."],
        ["Schreiben Sie im Plusquamperfekt: Der Zug fährt ab.", "Der Zug war abgefahren."],
        ["Verbinden Sie. Beginnen Sie mit *als*: Ich kam am Flughafen an. Das Flugzeug war schon gestartet.", "Als ich am Flughafen ankam, war das Flugzeug schon gestartet."],
      ],
    },
    cloze: {
      title: "Grüße aus den Bergen",
      text: [
        "Liebe Eltern,",
        "wir sind gut in Südtirol angekommen! Die Fahrt war allerdings {1} als geplant. Nachdem wir in München umgestiegen {2}, blieb der Zug zwei Stunden stehen. Ein Baum war auf die Gleise {3}.",
        "Unser Hotel liegt direkt {4} einem kleinen See. Gestern sind wir auf einen Berg gewandert, {5} über 2000 Meter hoch ist. Die Aussicht war toll, {6} es ein bisschen neblig war.",
        "Heute regnet es. {7} Jonas ein Buch liest, schreibe ich euch diese E-Mail. Morgen wollen wir Bozen besichtigen, bevor wir am Sonntag wieder nach Hause {8}.",
        "Liebe Grüße\nFranziska",
      ],
      gaps: [
        ["länger", "lang", "am längsten", "als after an adjective needs the comparative: länger als."],
        ["waren", "hatten", "wurden", "umsteigen takes sein: Plusquamperfekt with waren."],
        ["gefallen", "fallen", "gefällt", "war + participle of fallen: war gefallen."],
        ["an", "auf", "zu", "A place next to water: an einem See."],
        ["der", "den", "das", "der Berg is masculine and the subject of the relative clause."],
        ["obwohl", "trotzdem", "weil", "A contrast with the verb at the end: obwohl."],
        ["Während", "Nachdem", "Bis", "Both things happen at the same time."],
        ["fahren", "fährt", "gefahren", "The subject is wir and the verb goes to the end after bevor."],
      ],
    },
    words: [
      ["Ich war krank und musste die Reise ___. (cancel)", "stornieren"],
      ["Auf der Autobahn gab es einen langen ___. (traffic jam)", "Stau"],
      ["Wir waren zu spät am Bahnhof und haben den Zug ___. (missed)", "verpasst"],
      ["In Wien haben wir bei Freunden ___. (stayed overnight)", "übernachtet"],
      ["An der Grenze mussten wir unsere ___ zeigen. (ID cards)", "Ausweise"],
      ["Die Aussicht vom Turm war wirklich ___. (impressive)", "beeindruckend"],
    ],
    reading: {
      title: "Mit dem Nachtzug in die Schweiz",
      text: [
        "Eigentlich wollte ich fliegen. Aber meine Freundin Tine hatte mir so lange vom Nachtzug erzählt, dass ich schließlich zwei Plätze von Hamburg nach Zürich buchte.",
        "Um halb zehn abends standen wir am Bahnsteig. Tine hatte belegte Brote vorbereitet, ich hatte Karten eingepackt. Unser Abteil war eng: vier Betten, ein winziger Tisch und kaum Platz für die Koffer. Mit uns reiste ein älteres Ehepaar, das seine Tochter besuchen wollte. Nachdem wir uns vorgestellt hatten, spielten wir zu viert bis Mitternacht Karten.",
        "Geschlafen habe ich danach leider nur wenig. Der Zug hielt oft, und der Mann im Bett über mir schnarchte laut. Um vier Uhr morgens stand ich auf dem Gang und ärgerte mich über meine Idee.",
        "Dann wurde es langsam hell. Als ich aus dem Fenster schaute, sah ich zum ersten Mal in meinem Leben hohe Berge. Die Sonne ging gerade auf, und niemand sagte ein Wort. In diesem Moment waren die Müdigkeit und der Ärger vergessen.",
        "Wir kamen mit vierzig Minuten Verspätung an. Billiger als ein Flug war die Reise auch nicht. Trotzdem habe ich für den Rückweg wieder den Nachtzug gebucht. Nur Ohrstöpsel habe ich vorher noch in einer Apotheke gekauft. – Lars, 29",
      ],
      tasks: [
        ["Warum ist Lars mit dem Nachtzug gefahren?", "Eine Freundin hatte ihn neugierig gemacht.", "Es gab keinen Flug mehr.", "Der Zug war viel billiger.", "meine Freundin Tine hatte mir so lange vom Nachtzug erzählt"],
        ["Wie war der Abend im Abteil?", "Die Reisenden haben zusammen gespielt.", "Es gab Streit um die Betten.", "Alle gingen früh schlafen.", "spielten wir zu viert bis Mitternacht Karten"],
        ["Warum konnte Lars nicht gut schlafen?", "Es war zu laut.", "Er hatte Angst.", "Sein Bett war kaputt.", "der Mann im Bett über mir schnarchte laut"],
        ["Was hat seine Stimmung verändert?", "der Blick aus dem Fenster", "ein Gespräch mit dem Ehepaar", "das Frühstück im Zug", "sah ich zum ersten Mal in meinem Leben hohe Berge"],
        ["Was hat Lars für die Rückreise entschieden?", "Er fährt wieder mit dem Nachtzug.", "Er nimmt das Flugzeug.", "Er fährt tagsüber mit dem Zug.", "Trotzdem habe ich für den Rückweg wieder den Nachtzug gebucht."],
      ],
    },
    speaking: plan("Ausflug mit dem Deutschkurs", "Sie möchten mit Ihrem Deutschkurs einen Tagesausflug machen.", ["Wohin?", "Verkehrsmittel", "Programm", "Essen", "Was machen wir bei schlechtem Wetter?"], [
      "A: Wohin sollen wir fahren? Ich schlage vor, dass wir nach Bonn fahren. Die Stadt ist nicht weit.",
      "B: Bonn ist schön, aber dort waren viele schon. Wie wäre es, wenn wir an einen See fahren?",
      "A: Gern, wenn das Wetter gut ist. Fahren wir mit dem Zug oder mit dem Bus?",
      "B: Ich finde den Zug besser. Mit einem Gruppenticket ist das günstig.",
      "A: Stimmt. Könntest du dich um die Fahrkarten kümmern?",
      "B: Ja, das mache ich. Essen bringt jeder selbst mit, dann machen wir ein Picknick.",
      "A: Und falls es regnet, gehen wir in ein Museum. Ich suche eins in der Nähe.",
      "B: Einverstanden. Dann machen wir es so!",
    ]),
    writing: [
      {
        prompt: "Du warst eine Woche in einem Hotel und warst nicht zufrieden. Schreib an den Hoteldirektor, Herrn Aumann", min: 80, max: 110,
        points: ["Wann warst du dort?", "Beschreib zwei Probleme.", "Wie hat das Personal reagiert?", "Was erwartest du jetzt?"],
        model: "Sehr geehrter Herr Aumann,\nvom 3. bis zum 10. August habe ich mit meiner Familie in Ihrem Hotel gewohnt. Leider waren wir mit unserem Aufenthalt nicht zufrieden. Wir hatten ein ruhiges Zimmer mit Balkon gebucht, bekamen aber ein Zimmer direkt über der Bar. Dort war es bis zwei Uhr nachts laut. Außerdem funktionierte die Dusche drei Tage lang nicht. Nachdem ich mich an der Rezeption beschwert hatte, passierte zwei Tage lang nichts. Die Mitarbeiter waren zwar freundlich, konnten uns aber nicht helfen. Ich erwarte deshalb, dass Sie uns einen Teil des Preises zurückzahlen.\nMit freundlichen Grüßen\nSam Novak",
      },
      {
        prompt: "Dein Kollege Nico schreibt: „Ich möchte mit zwei kleinen Kindern eine Woche Urlaub in Deutschland machen. Hast du einen Tipp für mich?“ Antworte Nico", min: 80, max: 110,
        points: ["Empfiehl einen Ort.", "Erklär, warum er gut für Kinder ist.", "Sag, wie man dorthin kommt.", "Erzähl von deiner eigenen Reise."],
        model: "Lieber Nico,\nich habe eine gute Idee für euch: Fahrt an die Nordsee, zum Beispiel nach Sankt Peter-Ording! Dort gibt es einen riesigen Strand, an dem die Kinder viel Platz zum Spielen haben. Bei Ebbe kann man außerdem mit einem Führer durch das Watt gehen und kleine Tiere entdecken. Ihr könnt bequem mit dem Zug über Hamburg fahren. Ich war letzten Sommer mit meinem Neffen dort. Nachdem wir den ganzen Tag draußen gewesen waren, schlief er jeden Abend sofort ein. Bucht die Unterkunft aber früh, denn im Juli ist alles voll.\nViele Grüße\nSam",
      },
    ],
  },
  {
    sentences: {
      title: "Join the sentences", tag: "VP", hint: "obwohl and dass: verb at the end. trotzdem and deshalb: the verb comes next.", rule: "Obwohl ich nervös war, … · Es regnet. Trotzdem gehen wir … · so müde, dass …",
      tasks: [
        ["Verbinden Sie. Beginnen Sie mit *obwohl*: Ich war nervös. Ich habe die Prüfung bestanden.", "Obwohl ich nervös war, habe ich die Prüfung bestanden."],
        ["Verbinden Sie mit *trotzdem*: Es regnet. Wir gehen spazieren.", "Es regnet. Trotzdem gehen wir spazieren.|Es regnet. Wir gehen trotzdem spazieren."],
        ["Verbinden Sie mit *deshalb*: Sie hatte Angst vor dem Hund. Sie ging schnell weiter.", "Sie hatte Angst vor dem Hund. Deshalb ging sie schnell weiter.|Sie hatte Angst vor dem Hund. Sie ging deshalb schnell weiter."],
        ["Verbinden Sie mit *so …, dass*: Ich war müde. Ich bin sofort eingeschlafen.", "Ich war so müde, dass ich sofort eingeschlafen bin."],
        ["Ordnen Sie. Beginnen Sie mit *wir*: stolz / auf / sind / unsere Tochter", "Wir sind stolz auf unsere Tochter."],
      ],
    },
    cloze: {
      title: "Eine Entschuldigung",
      text: [
        "Liebe Elif,",
        "es tut mir leid, dass ich gestern am Telefon so unfreundlich {1}. Ich hatte den ganzen Tag Stress und war {2} müde, dass ich kaum zuhören konnte. Das ist natürlich keine Entschuldigung.",
        "{3} du selbst viel zu tun hast, nimmst du dir immer Zeit für mich. Deshalb {4} ich mich jetzt über mich selbst. Du bist eine {5} Freundin, auf {6} ich mich immer verlassen kann.",
        "Darf ich dich am Samstag zum Essen {7}? Dann können wir in Ruhe reden. Ich hoffe, du bist nicht mehr böse {8} mich.",
        "Deine Karo",
      ],
      gaps: [
        ["war", "bin", "wäre", "gestern: past tense, and it really happened, so no Konjunktiv."],
        ["so", "sehr", "zu", "so + adjective …, dass shows the result."],
        ["Obwohl", "Trotzdem", "Damit", "A contrast with the verb at the end: obwohl."],
        ["ärgere", "ärgert", "geärgert", "ich ärgere mich über …"],
        ["gute", "guten", "guter", "eine + feminine noun in the nominative: eine gute Freundin."],
        ["die", "der", "den", "sich verlassen auf + accusative; die Freundin is feminine: auf die."],
        ["einladen", "einzuladen", "eingeladen", "After the modal verb darf: infinitive without zu."],
        ["auf", "für", "an", "Fixed preposition: böse auf + accusative."],
      ],
    },
    words: [
      ["Mach dir keine ___! Alles wird gut. (worries)", "Sorgen"],
      ["Als Kind war ich sehr ___ und sprach kaum mit Fremden. (shy)", "schüchtern"],
      ["Seit sie in Kanada lebt, ___ sie ihre Familie. (misses)", "vermisst"],
      ["Das Fest war toll und die ___ war fröhlich. (atmosphere)", "Stimmung"],
      ["Ohne ___ funktioniert keine Freundschaft. (trust)", "Vertrauen"],
      ["Unser Nachbar trägt mir oft die Einkäufe nach oben. Er ist sehr ___. (helpful)", "hilfsbereit"],
    ],
    reading: {
      title: "Richtig streiten",
      text: [
        "„Bei uns gibt es nie Streit.“ Manche Paare und Familien sind stolz auf diesen Satz. Der Psychologe Arne Behrens hört ihn nicht so gern. „Wo Menschen zusammenleben, haben sie verschiedene Wünsche. Wenn niemand darüber spricht, sammelt sich der Ärger, bis er wegen einer Kleinigkeit herauskommt“, sagt er.",
        "In seinen Kursen lernen die Teilnehmer, besser zu streiten. Die erste Regel klingt einfach: Sprechen Sie über sich selbst. Wer sagt „Du hörst mir nie zu!“, greift den anderen an. Wer dagegen sagt „Ich bin enttäuscht, weil ich dir etwas erzählen wollte“, macht es dem anderen leichter zu reagieren. Auch Wörter wie „immer“ und „nie“ sollte man vermeiden, denn sie stimmen selten.",
        "Die zweite Regel betrifft den Zeitpunkt. Direkt nach der Arbeit oder kurz vor dem Einschlafen sollte man keine schwierigen Themen besprechen. Behrens empfiehlt, eine Pause zu machen, wenn jemand zu wütend ist. Wichtig ist aber, dass man danach wirklich weiterredet.",
        "Und wer hat am Ende recht? „Das ist die falsche Frage“, meint der Psychologe. Ein guter Streit hat keinen Gewinner, sondern eine Lösung, mit der beide leben können. Manchmal bleibt man auch verschiedener Meinung. Trotzdem kann man danach wieder zusammen lachen.",
      ],
      tasks: [
        ["Was denkt Arne Behrens über Familien, die nie streiten?", "Dort werden Probleme vielleicht nicht angesprochen.", "Sie sind ein gutes Vorbild.", "Sie haben weniger Stress als andere.", "Wenn niemand darüber spricht, sammelt sich der Ärger"],
        ["Welcher Satz passt zu seiner ersten Regel?", "„Ich bin traurig, weil du nicht angerufen hast.“", "„Du rufst mich nie an!“", "„Immer vergisst du alles!“", "Sprechen Sie über sich selbst."],
        ["Wann sollte man schwierige Themen nicht besprechen?", "wenn man gerade von der Arbeit kommt", "wenn man eine Pause gemacht hat", "wenn beide ausgeschlafen sind", "Direkt nach der Arbeit oder kurz vor dem Einschlafen sollte man keine schwierigen Themen besprechen."],
        ["Was soll man tun, wenn jemand sehr wütend ist?", "kurz aufhören und später weitersprechen", "das Thema für immer vergessen", "einen Freund anrufen", "Wichtig ist aber, dass man danach wirklich weiterredet."],
        ["Wann ist ein Streit nach seiner Meinung gut?", "wenn beide die Lösung akzeptieren können", "wenn einer gewinnt", "wenn am Ende alle die gleiche Meinung haben", "eine Lösung, mit der beide leben können"],
      ],
    },
    speaking: discuss("Soll man immer ehrlich sein?", [
      "Gudrun, 55, Krankenschwester: „Ich sage immer, was ich denke, auch wenn es unangenehm ist. Echte Freunde können die Wahrheit vertragen.“",
      "Tarek, 24, Student: „Kleine Lügen sind manchmal besser. Wenn mir ein Geschenk nicht gefällt, sage ich das nicht. Ich möchte niemanden verletzen.“",
    ], "In den Texten geht es um Ehrlichkeit. Gudrun ist der Meinung, dass man immer die Wahrheit sagen sollte. Tarek sieht das anders: Er möchte niemanden verletzen und findet kleine Lügen in Ordnung. Ich denke, es kommt auf die Situation an. Bei wichtigen Themen bin ich ehrlich, auch wenn es schwer ist. Aber wenn meine Tante für mich kocht, sage ich immer, dass es schmeckt. Ich habe die Erfahrung gemacht, dass man Kritik auch freundlich sagen kann. Wie sehen Sie das?"),
    writing: [
      {
        prompt: "In einem Forum wird diskutiert: „Können Kollegen auch Freunde sein?“ Schreib deine Meinung", min: 80, max: 110,
        points: ["Was denkst du darüber?", "Was ist schön daran?", "Welche Probleme kann es geben?", "Erzähl von einer Erfahrung."],
        model: "Ich glaube, dass Kollegen sehr gute Freunde werden können. Man sieht sich jeden Tag, kennt die gleichen Probleme und kann zusammen lachen. Dadurch macht die Arbeit mehr Spaß. Schwierig wird es, wenn einer plötzlich Chef wird oder wenn es Streit gibt. Dann kann man sich nämlich nicht einfach aus dem Weg gehen. Meine beste Freundin habe ich vor sechs Jahren in einem Hotel kennengelernt, in dem wir beide gearbeitet haben. Obwohl wir heute verschiedene Stellen haben, treffen wir uns jede Woche. Trotzdem erzähle ich bei der Arbeit nicht jedem alles über mein Privatleben.",
      },
      {
        prompt: "Du hast den Geburtstag deiner Nachbarin Frau Wolters verpasst, obwohl sie dich eingeladen hatte. Schreib ihr einen kurzen Brief", min: 80, max: 110,
        points: ["Entschuldige dich.", "Erklär, was passiert ist.", "Gratuliere ihr nachträglich.", "Lade sie zu etwas ein."],
        model: "Liebe Frau Wolters,\nes tut mir sehr leid, dass ich am Samstag nicht zu Ihrer Geburtstagsfeier gekommen bin. Ich hatte mich wirklich auf den Abend gefreut. Leider musste meine Tochter am Nachmittag ins Krankenhaus, weil sie vom Fahrrad gefallen war. Zum Glück ist nichts Schlimmes passiert, aber ich war so aufgeregt, dass ich vergessen habe, Sie anzurufen. Herzlichen Glückwunsch nachträglich! Ich wünsche Ihnen Gesundheit und viel Freude im neuen Lebensjahr. Darf ich Sie am Sonntag zu Kaffee und Kuchen einladen? Ich backe einen Apfelkuchen nach dem Rezept meiner Großmutter.\nHerzliche Grüße\nSam Novak",
      },
    ],
  },
  {
    sentences: {
      title: "Join the ideas", tag: "VP", hint: "Each connector has two fixed parts. weder … noch is already negative.", rule: "weder … noch · sowohl … als auch · nicht nur …, sondern auch · zwar …, aber · entweder … oder",
      tasks: [
        ["Verbinden Sie mit *weder … noch*: Er isst kein Fleisch. Er isst keinen Fisch.", "Er isst weder Fleisch noch Fisch.|Er isst weder Fisch noch Fleisch."],
        ["Verbinden Sie mit *sowohl … als auch*: Wir haben Tee. Wir haben Kaffee.", "Wir haben sowohl Tee als auch Kaffee.|Wir haben sowohl Kaffee als auch Tee."],
        ["Verbinden Sie mit *nicht nur …, sondern auch*: Das Essen war lecker. Das Essen war günstig.", "Das Essen war nicht nur lecker, sondern auch günstig.|Das Essen war nicht nur günstig, sondern auch lecker."],
        ["Verbinden Sie mit *zwar …, aber*: Die Küche ist klein. Sie ist gemütlich.", "Die Küche ist zwar klein, aber gemütlich.|Die Küche ist zwar klein, aber sie ist gemütlich."],
        ["Verbinden Sie. Beginnen Sie mit *entweder*: Wir kochen zu Hause. Wir bestellen eine Pizza.", "Entweder kochen wir zu Hause, oder wir bestellen eine Pizza.|Entweder wir kochen zu Hause, oder wir bestellen eine Pizza.|Entweder kochen wir zu Hause oder bestellen eine Pizza."],
      ],
    },
    cloze: {
      title: "Antwort auf eine Einladung",
      text: [
        "Lieber Stefan,",
        "vielen Dank für die Einladung zu {1} Grillfest! Wir kommen sehr gern. Ich habe allerdings noch eine Frage: Gibt es auch etwas {2} Fleisch? Meine Schwester, {3} mich gerade besucht, ist Vegetarierin. Sie isst {4} Fleisch noch Fisch.",
        "Wir bringen gern etwas mit, entweder einen Kartoffelsalat {5} einen Nachtisch. Sag mir bitte, {6} dir lieber ist.",
        "Das Wetter soll zwar nicht perfekt sein, {7} das ist kein Problem. Wir ziehen uns einfach warm an. Ich freue mich schon {8}, euch alle wiederzusehen!",
        "Herzliche Grüße\nBeate",
      ],
      gaps: [
        ["eurem", "euer", "euren", "zu + dative; das Grillfest is neuter: zu eurem."],
        ["ohne", "gegen", "bei", "ohne Fleisch = without meat."],
        ["die", "der", "sie", "Relative pronoun for die Schwester. The verb is at the end of the clause."],
        ["weder", "entweder", "sowohl", "noch later in the sentence tells you: weder … noch."],
        ["oder", "noch", "und", "entweder … oder."],
        ["was", "dass", "ob", "An indirect question: Was ist dir lieber?"],
        ["aber", "sondern", "denn", "zwar …, aber."],
        ["darauf", "darüber", "dafür", "sich freuen auf for something in the future: darauf."],
      ],
    },
    words: [
      ["Nein danke, ich kann nichts mehr essen. Ich bin ___. (full)", "satt"],
      ["Vorsicht, die Soße ist sehr ___! (spicy)", "scharf"],
      ["Kannst du bitte den Tisch ___? Die Gäste kommen gleich. (lay)", "decken"],
      ["Von zwölf Gästen haben schon zehn ___. (accepted)", "zugesagt"],
      ["Nüsse darf sie nicht essen, sie hat eine ___. (allergy)", "Allergie|Nussallergie"],
      ["Möchtest du den Käse mal ___? (try)", "probieren"],
    ],
    reading: {
      title: "Zu Gast bei Fremden",
      text: [
        "Einmal im Monat klingelt es bei Rosa und Klaus Petermann, und zwölf fremde Menschen setzen sich an ihren Tisch. Das Ehepaar macht bei der Aktion „Stadt am Tisch“ mit: Wer gern kocht, lädt andere Bewohner zum Abendessen ein. Die Gäste melden sich online an und erfahren die Adresse erst einen Tag vorher.",
        "„Nachdem unsere Kinder ausgezogen waren, war es abends sehr still“, erinnert sich Rosa. „Jetzt kommen sowohl Studenten als auch Rentner zu uns.“ Es gibt immer drei Gänge, und mindestens ein Gericht ist vegetarisch. Einen festen Preis gibt es nicht. Jeder gibt so viel, wie er möchte. Damit werden nur die Zutaten bezahlt, verdienen möchten die Petermanns nichts.",
        "Am Anfang war Klaus skeptisch. Er hatte Sorge, dass niemand miteinander reden würde. Deshalb liegt auf jedem Teller eine kleine Karte mit einer Frage, zum Beispiel: „Welches Essen erinnert Sie an Ihre Kindheit?“ Das funktioniert so gut, dass die letzten Gäste oft erst nach Mitternacht gehen.",
        "Nicht jeder Abend ist perfekt. Einmal brannte die Hauptspeise an, und alle aßen Brot mit Käse. „Das war einer unserer lustigsten Abende“, sagt Klaus. Drei Gäste von damals treffen sich inzwischen selbst jeden Monat zum Kochen.",
      ],
      tasks: [
        ["Was ist „Stadt am Tisch“?", "Privatleute kochen zu Hause für andere Bewohner.", "Rentner betreiben zusammen ein Restaurant.", "Studenten machen einen Kochkurs.", "Wer gern kocht, lädt andere Bewohner zum Abendessen ein."],
        ["Warum machen die Petermanns mit?", "Es war ihnen zu Hause zu ruhig.", "Sie möchten Geld verdienen.", "Ihre Kinder haben sie darum gebeten.", "war es abends sehr still"],
        ["Wie viel zahlen die Gäste?", "Sie entscheiden selbst.", "den Preis für drei Gänge", "gar nichts", "Jeder gibt so viel, wie er möchte."],
        ["Wozu liegen Karten auf den Tellern?", "Sie helfen den Gästen, ins Gespräch zu kommen.", "Sie zeigen, wo man sitzt.", "Sie erklären die Zutaten.", "Er hatte Sorge, dass niemand miteinander reden würde."],
        ["Was sagt Klaus über den Abend mit der verbrannten Hauptspeise?", "Er hat ihn in guter Erinnerung.", "Die Gäste waren enttäuscht.", "Danach wollte er aufhören.", "Das war einer unserer lustigsten Abende"],
      ],
    },
    speaking: plan("Internationales Essen", "Ihr Deutschkurs ist bald zu Ende. Zum Abschluss möchten Sie ein internationales Essen organisieren.", ["Wann und wo?", "Wer kocht was?", "Gäste mit Allergien", "Getränke und Geschirr", "Musik oder Spiele"], [
      "A: Wie wäre es, wenn jeder ein Gericht aus seiner Heimat mitbringt?",
      "B: Tolle Idee! Dann haben wir nicht nur Nudelsalat, sondern auch etwas Besonderes.",
      "A: Ich schlage vor, dass wir am letzten Kurstag um 18 Uhr anfangen. Wir könnten im Kursraum essen.",
      "B: Das geht, aber wir müssen zuerst die Kursleiterin fragen. Könntest du das machen?",
      "A: Ja, klar. Manche essen kein Fleisch, und Lin hat eine Allergie gegen Nüsse.",
      "B: Dann schreibt jeder die Zutaten auf einen Zettel. Ich bringe Teller und Gläser mit.",
      "A: Und ich kümmere mich um die Musik. Jeder kann mir ein Lied schicken.",
      "B: Einverstanden. Dann machen wir es so!",
    ]),
    writing: [
      {
        prompt: "Deine Freundin Paula schreibt: „Am Samstag kommen zehn Gäste, und ich kann überhaupt nicht kochen! Hilfst du mir?“ Antworte Paula", min: 80, max: 110,
        points: ["Beruhige sie.", "Schlag ein einfaches Essen vor.", "Erklär kurz, wie man es macht.", "Sag, wie und wann du helfen kannst."],
        model: "Liebe Paula,\nkeine Panik, das schaffen wir zusammen! Für zehn Leute würde ich eine große Gemüsesuppe kochen, denn die ist nicht nur günstig, sondern auch einfach. Du brauchst Kartoffeln, Karotten, Zwiebeln und Tomaten. Zuerst schneidest du alles klein und brätst die Zwiebeln kurz an. Dann gibst du das Gemüse und drei Liter Wasser dazu und lässt alles eine halbe Stunde kochen. Dazu gibt es frisches Brot und Käse. Am Samstag habe ich ab 15 Uhr Zeit. Ich kann entweder den Nachtisch mitbringen oder dir beim Schneiden helfen. Was ist dir lieber?\nLiebe Grüße\nSam",
      },
      {
        prompt: "In einem Forum fragt jemand: „Sollte man weniger Fleisch essen?“ Schreib deine Meinung", min: 80, max: 110,
        points: ["Wie oft isst du Fleisch?", "Welche Gründe sprechen für weniger Fleisch?", "Was spricht dagegen?", "Was ist dein Vorschlag?"],
        model: "Ich esse ungefähr zweimal pro Woche Fleisch, früher war es fast jeden Tag. Meiner Meinung nach sollte man weniger Fleisch essen, weil das sowohl für die Gesundheit als auch für die Umwelt besser ist. Außerdem kann man dann Fleisch von besserer Qualität kaufen. Andererseits gehört Fleisch in vielen Familien zu einem guten Essen dazu, und manche Leute haben nach einem Salat noch Hunger. Verbote finde ich deshalb falsch. Mein Vorschlag ist ein fester Tag ohne Fleisch in jeder Kantine. So können alle neue Gerichte probieren, ohne dass sie ganz auf etwas verzichten müssen.",
      },
    ],
  },
];
