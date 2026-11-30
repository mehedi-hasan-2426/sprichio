import type { Course, GrammarLesson, GrammarTopic, Item, Category } from "../lib/types.ts";
import { LESSONS } from "./grammar-lessons.ts";
import { MORE_ROWS } from "./grammar-more.ts";
import { PREPOSITION_TOPICS } from "./grammar-prepositions.ts";

export type Row = [prompt: string, answer: string | string[], options?: string[]];
export type Level = "easy" | "medium" | "hard";
export type ExtraRow = [level: Level, prompt: string, answer: string | string[], options?: string[]];
export interface Topic {
  slug: string;
  title: string;
  group: string;
  summary: string;
  rule: string;
  tag: Category;
  rows: Row[];
}

const core: Topic[] = [
  {
    slug: "cases/dative", title: "Dative case", group: "Cases", tag: "KA",
    summary: "Articles after dative verbs and prepositions.",
    rule: "The dative answers wem? Masculine and neuter use dem/einem, feminine der/einer, plural den. Plural nouns usually add -n unless their plural already ends in -n or -s. Mit, nach, bei, seit, von, zu and aus take dative.",
    rows: [
      ["Ich fahre mit ___ Bus zur Arbeit.", "dem", ["den", "dem", "der"]],
      ["Wir helfen ___ Nachbarin beim Tragen.", "der", ["die", "den", "der"]],
      ["Sie kommt aus ___ kleinen Dorf.", "einem", ["ein", "einen", "einem"]],
      ["Das Geschenk gehört ___ Kind. (das)", "dem"],
      ["Seit ___ Monat lerne ich hier. (ein)", "einem"],
      ["Er wohnt bei ___ Eltern. (sein)", "seinen"],
      ["Ergänzen Sie: Ich fahre mit ___ Kindern zum See. (die)", "den"],
      ["Schreiben Sie richtig: Sie spricht mit / der Nachbar.", "Sie spricht mit dem Nachbarn."],
      ["Schreiben Sie richtig: Das Fahrrad gehört / meine Schwester.", "Das Fahrrad gehört meiner Schwester."],
    ],
  },
  {
    slug: "cases/accusative-dative", title: "Accusative or dative", group: "Cases", tag: "KA",
    summary: "Objects and location versus destination.",
    rule: "A direct object often takes accusative; a recipient often takes dative. With two-way prepositions, a location uses dative (wo?) and a destination uses accusative (wohin?). Movement alone does not determine the case: walking inside a park is still a location.",
    rows: [
      ["Ich stelle die Tasche auf ___ Stuhl.", "den", ["dem", "den", "der"]],
      ["Die Tasche steht auf ___ Stuhl.", "dem", ["den", "das", "dem"]],
      ["Wir danken ___ Fahrer.", "dem", ["den", "dem", "der"]],
      ["Ich sehe ___ Lehrer. (der)", "den"],
      ["Sie gibt ___ Kind einen Apfel. (das)", "dem"],
      ["Wir gehen in ___ Küche. (die; Ziel)", "die"],
      ["Ergänzen Sie beide Formen: Er legt das Buch auf ___ Tisch. Es liegt auf ___ Tisch. (der)", ["den", "dem"]],
      ["Schreiben Sie richtig: Ich helfe / mein Bruder.", "Ich helfe meinem Bruder."],
      ["Schreiben Sie richtig: Wir besuchen / unsere Nachbarin.", "Wir besuchen unsere Nachbarin."],
    ],
  },
  {
    slug: "cases/nominative-accusative-dative", title: "Nominative, accusative or dative", group: "Cases", tag: "KA",
    summary: "Identify subjects, direct objects and recipients.",
    rule: "The subject answers wer? and is nominative. A direct object answers wen/was? and is usually accusative. A recipient answers wem? and is usually dative. The verb or preposition can require a particular case; helfen always takes dative.",
    rows: [
      ["___ Verkäufer erklärt den Preis.", "Der", ["Den", "Dem", "Der"]],
      ["Ich frage ___ Verkäufer nach dem Preis.", "den", ["dem", "der", "den"]],
      ["Ich gebe ___ Verkäufer das Geld.", "dem", ["der", "dem", "den"]],
      ["___ Kind malt ein Bild. (das)", "Das"],
      ["Wir kaufen ___ Kind ein Buch. (das)", "dem"],
      ["Sie sucht ___ Schlüssel. (der)", "den"],
      ["Ergänzen Sie: ___ Mann gibt ___ Kind einen Ball. (der; das)", ["Der", "dem"]],
      ["Schreiben Sie richtig: Der Gast / bestellt / ein Kaffee.", "Der Gast bestellt einen Kaffee."],
      ["Schreiben Sie richtig: Die Lehrerin / hilft / die Kinder.", "Die Lehrerin hilft den Kindern."],
    ],
  },
  {
    slug: "cases/dative-pronouns", title: "Dative pronouns", group: "Cases", tag: "KA",
    summary: "Practise mir, dir, ihm, ihr, uns, euch and ihnen.",
    rule: "Dative pronouns are mir, dir, ihm, ihr, ihm, uns, euch, ihnen and formal Ihnen. Use them after dative verbs such as helfen, danken, gehören and gefallen, and after dative prepositions.",
    rows: [
      ["Kannst du ___ helfen? (ich)", "mir", ["mich", "mir", "mein"]],
      ["Das Kleid gefällt ___. (sie, Singular)", "ihr", ["sie", "ihn", "ihr"]],
      ["Ich danke ___. (du)", "dir", ["dich", "dir", "du"]],
      ["Der Lehrer erklärt ___ die Aufgabe. (wir)", "uns"],
      ["Das Fahrrad gehört ___. (er)", "ihm"],
      ["Ich komme mit ___. (ihr, Plural)", "euch"],
      ["Schreiben Sie mit Pronomen: Ich helfe der Frau.", "Ich helfe ihr."],
      ["Schreiben Sie mit Pronomen: Wir danken den Freunden.", "Wir danken ihnen."],
      ["Schreiben Sie mit Pronomen: Das Essen schmeckt dem Kind.", "Das Essen schmeckt ihm.|Es schmeckt ihm."],
    ],
  },
  {
    slug: "verbs/reflexive", title: "Reflexive verbs", group: "Verbs", tag: "VF",
    summary: "Reflexive pronouns in everyday routines and feelings.",
    rule: "The reflexive pronoun refers back to the subject: ich freue mich, du freust dich, er/sie freut sich, wir freuen uns, ihr freut euch, sie freuen sich. With another accusative object, some verbs use a dative pronoun: Ich wasche mir die Hände.",
    rows: [
      ["Ich freue ___ auf den Besuch.", "mich", ["mir", "mich", "sich"]],
      ["Wir treffen ___ vor dem Museum.", "uns", ["euch", "sich", "uns"]],
      ["Du wäschst ___ die Hände.", "dir", ["dich", "dir", "sich"]],
      ["Sie interessiert ___ für Musik. (sie, Singular)", "sich"],
      ["Beeilt ihr ___ bitte?", "euch"],
      ["Ich erinnere ___ an die Reise.", "mich"],
      ["Ordnen Sie: wir / uns / für den Kurs / anmelden. (Präsens)", "Wir melden uns für den Kurs an."],
      ["Ordnen Sie: du / dich / am Sonntag / ausruhen. (Präsens)", "Du ruhst dich am Sonntag aus."],
      ["Ordnen Sie: ich / mir / die Zähne / putzen. (Präsens)", "Ich putze mir die Zähne."],
    ],
  },
  {
    slug: "verbs/separable", title: "Separable verbs", group: "Verbs", tag: "VP",
    summary: "Separate prefixes in statements, questions and modal clauses.",
    rule: "In a main clause the conjugated verb is early and the separable prefix goes at the end: Ich rufe dich an. With a modal verb, the infinitive stays together at the end: Ich muss dich anrufen. In a subordinate clause the complete conjugated verb goes last.",
    rows: [
      ["Der Zug fährt um acht ___. (abfahren)", "ab", ["an", "ab", "auf"]],
      ["Bitte ___ Sie morgen an. (anrufen)", "rufen", ["anrufen", "ruft", "rufen"]],
      ["Ich muss heute ___.", "einkaufen", ["kaufe ein", "einkaufen", "ein kaufe"]],
      ["Sie ___ das Fenster auf. (aufmachen)", "macht"],
      ["Wann ___ du zurück? (zurückkommen)", "kommst"],
      ["Wir räumen die Küche ___. (aufräumen)", "auf"],
      ["Ordnen Sie: ich / dich / morgen / anrufen. (Präsens)", "Ich rufe dich morgen an."],
      ["Ordnen Sie: er / um sieben / aufstehen. (Präsens)", "Er steht um sieben auf."],
      ["Ordnen Sie: wir / müssen / um sechs / aufstehen.", "Wir müssen um sechs aufstehen."],
    ],
  },
  {
    slug: "verbs/irregular", title: "Irregular present-tense verbs", group: "Verbs", tag: "VF",
    summary: "Common vowel changes with du and er/sie/es.",
    rule: "Some frequent verbs change their vowel with du and er/sie/es: fahren → fährt, lesen → liest, sprechen → spricht, nehmen → nimmt. The wir, ihr and plural sie forms generally keep the infinitive vowel. Learn the forms in a useful phrase.",
    rows: [
      ["Er ___ jeden Morgen die Zeitung.", "liest", ["lest", "liest", "lesen"]],
      ["Du ___ heute den Bus.", "nimmst", ["nehmt", "nehme", "nimmst"]],
      ["Sie ___ nach Hamburg. (sie, Singular)", "fährt", ["fahrt", "fährt", "fahren"]],
      ["Mein Bruder ___ gut Deutsch. (sprechen)", "spricht"],
      ["Du ___ den Schlüssel. (vergessen)", "vergisst"],
      ["Er ___ seiner Nachbarin. (helfen)", "hilft"],
      ["Schreiben Sie mit er: Ich esse gern Reis.", "Er isst gern Reis."],
      ["Schreiben Sie mit du: Ich sehe den Bahnhof.", "Du siehst den Bahnhof."],
      ["Schreiben Sie mit sie (Singular): Ich schlafe lange.", "Sie schläft lange."],
    ],
  },
  {
    slug: "verbs/werden", title: "Werden: becoming and changing", group: "Verbs", tag: "VF",
    summary: "Use werden for occupations, age and changes.",
    rule: "Werden can mean become: ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie werden. Distinguish this main-verb meaning from its use as an auxiliary for future or passive constructions.",
    rows: [
      ["Meine Schwester ___ Ärztin.", "wird", ["werde", "wird", "werden"]],
      ["Du ___ morgen zwanzig.", "wirst", ["wird", "werdet", "wirst"]],
      ["Im Herbst ___ die Tage kürzer.", "werden", ["wird", "werden", "werde"]],
      ["Ich ___ langsam müde.", "werde"],
      ["Ihr ___ immer besser.", "werdet"],
      ["Das Wetter ___ wärmer.", "wird"],
      ["Ordnen Sie: er / Lehrer / werden. (Präsens)", "Er wird Lehrer."],
      ["Ordnen Sie: wir / bald / Eltern / werden. (Präsens)", "Wir werden bald Eltern."],
      ["Schreiben Sie im Perfekt: Sie wird Ärztin.", "Sie ist Ärztin geworden."],
    ],
  },
  {
    slug: "tenses/simple-past", title: "Simple past: sein, haben and modals", group: "Tenses", tag: "VF",
    summary: "Frequent Präteritum forms for everyday stories.",
    rule: "For everyday A2 communication, focus on war, hatte, konnte, musste and wollte. These forms are common even in speech. A modal verb sends the other infinitive to the end: Ich musste früh aufstehen.",
    rows: [
      ["Gestern ___ ich zu Hause. (sein)", "war", ["wäre", "war", "bin"]],
      ["Früher ___ wir kein Auto. (haben)", "hatten", ["haben", "hatte", "hatten"]],
      ["Als Kind ___ sie gut schwimmen. (können)", "konnte", ["könnte", "konnte", "kann"]],
      ["Du ___ gestern krank. (sein)", "warst"],
      ["Ich ___ letzten Samstag arbeiten. (müssen)", "musste"],
      ["Ihr ___ keine Zeit. (haben)", "hattet"],
      ["Schreiben Sie im Präteritum: Wir sind müde.", "Wir waren müde."],
      ["Schreiben Sie im Präteritum: Er hat einen Termin.", "Er hatte einen Termin."],
      ["Schreiben Sie im Präteritum: Ich muss früh gehen.", "Ich musste früh gehen."],
    ],
  },
  {
    slug: "tenses/future", title: "Future with werden", group: "Tenses", tag: "VF",
    summary: "Form Futur I and distinguish it from ordinary present-tense plans.",
    rule: "Futur I uses a conjugated form of werden plus an infinitive at the end. German also commonly uses the present with a future time phrase: Morgen fahre ich nach Bonn. Use the requested tense in these exercises.",
    rows: [
      ["Ich ___ morgen anrufen. (Futur I)", "werde", ["wird", "werde", "werden"]],
      ["Du wirst später ___.", "kommen", ["kommst", "gekommen", "kommen"]],
      ["Wir ___ die Wohnung besichtigen. (Futur I)", "werden", ["wird", "werden", "werdet"]],
      ["Er ___ den Antrag abgeben. (Futur I)", "wird"],
      ["Ihr ___ im Sommer reisen. (Futur I)", "werdet"],
      ["Sie wird das Essen ___. (kochen)", "kochen"],
      ["Schreiben Sie im Futur I: Ich lerne Deutsch.", "Ich werde Deutsch lernen."],
      ["Schreiben Sie im Futur I: Wir besuchen dich.", "Wir werden dich besuchen."],
      ["Schreiben Sie im Futur I: Du kaufst ein.", "Du wirst einkaufen."],
    ],
  },
  {
    slug: "tenses/present-perfect", title: "Present perfect", group: "Tenses", tag: "VF",
    summary: "Build a past statement with an auxiliary and participle.",
    rule: "Perfekt uses haben or sein plus Partizip II at the end. Many verbs use haben; movement to another place and changes of state often use sein. Subject, auxiliary, middle information and final participle form a sentence frame.",
    rows: [
      ["Ich ___ gestern gekocht.", "habe", ["bin", "habe", "hat"]],
      ["Wir sind nach Hause ___.", "gegangen", ["gehen", "ging", "gegangen"]],
      ["Er ___ lange geschlafen.", "hat", ["ist", "hat", "haben"]],
      ["Du hast einen Brief ___. (schreiben)", "geschrieben"],
      ["Sie ___ spät gekommen. (sie, Singular)", "ist"],
      ["Wir haben den Film ___. (sehen)", "gesehen"],
      ["Schreiben Sie im Perfekt: Ich kaufe Brot.", "Ich habe Brot gekauft."],
      ["Schreiben Sie im Perfekt: Er fährt nach Köln.", "Er ist nach Köln gefahren."],
      ["Schreiben Sie im Perfekt: Wir besuchen Oma.", "Wir haben Oma besucht."],
    ],
  },
  {
    slug: "tenses/perfect-sein", title: "Perfect with sein", group: "Tenses", tag: "VF",
    summary: "Movement, arrival and changes of state.",
    rule: "Use sein with many intransitive verbs of travel or change: ist gegangen, ist angekommen, ist eingeschlafen. Sein and bleiben also use sein: ist gewesen, ist geblieben. The auxiliary agrees with the subject.",
    rows: [
      ["Ich ___ mit dem Zug gefahren.", "bin", ["habe", "bin", "ist"]],
      ["Wir ___ früh aufgestanden.", "sind", ["haben", "ist", "sind"]],
      ["Das Kind ___ eingeschlafen.", "ist", ["hat", "ist", "sind"]],
      ["Du ___ nach Hause gegangen.", "bist"],
      ["Ihr ___ im Hotel geblieben.", "seid"],
      ["Meine Eltern ___ gestern angekommen.", "sind"],
      ["Schreiben Sie im Perfekt: Wir bleiben hier.", "Wir sind hier geblieben."],
      ["Schreiben Sie im Perfekt: Er steht früh auf.", "Er ist früh aufgestanden."],
      ["Schreiben Sie im Perfekt: Ich komme spät an.", "Ich bin spät angekommen."],
    ],
  },
  {
    slug: "tenses/perfect-haben", title: "Perfect with haben", group: "Tenses", tag: "VF",
    summary: "Past actions with objects and many everyday activities.",
    rule: "Most verbs form the perfect with haben, including many verbs with an accusative object and reflexive verbs. Useful examples are hat gekauft, hat gearbeitet and hat sich gefreut. Sleeping uses haben although falling asleep uses sein.",
    rows: [
      ["Du ___ das Fenster geöffnet.", "hast", ["bist", "hast", "hat"]],
      ["Sie ___ in einem Büro gearbeitet. (sie, Singular)", "hat", ["ist", "haben", "hat"]],
      ["Wir ___ uns gefreut.", "haben", ["sind", "haben", "hat"]],
      ["Ich ___ gut geschlafen.", "habe"],
      ["Ihr ___ eine Suppe bestellt.", "habt"],
      ["Die Gäste ___ viel gelacht.", "haben"],
      ["Schreiben Sie im Perfekt: Ich bezahle die Rechnung.", "Ich habe die Rechnung bezahlt."],
      ["Schreiben Sie im Perfekt: Wir lernen neue Wörter.", "Wir haben neue Wörter gelernt."],
      ["Schreiben Sie im Perfekt: Sie duscht am Abend.", "Sie hat am Abend geduscht."],
    ],
  },
  {
    slug: "tenses/past-participle", title: "Past participles", group: "Tenses", tag: "VF",
    summary: "Regular, irregular, separable and inseparable participles.",
    rule: "Regular participles often use ge-...-t. Irregular verbs often end in -en and must be learned. Separable prefixes put ge in the middle: eingekauft. Inseparable prefixes such as be-, ver- and er-, and verbs ending in -ieren, do not add ge-.",
    rows: [
      ["Wir haben gestern ___. (lernen)", "gelernt", ["gelernen", "gelernt", "lernt"]],
      ["Ich habe meine Tante ___. (besuchen)", "besucht", ["gebesucht", "besuchen", "besucht"]],
      ["Er hat lange ___. (telefonieren)", "telefoniert", ["getelefoniert", "telefoniert", "telefonieren"]],
      ["Sie hat Brot ___. (einkaufen)", "eingekauft"],
      ["Wir haben Wasser ___. (trinken)", "getrunken"],
      ["Du hast die Frage ___. (verstehen)", "verstanden"],
      ["Ergänzen Sie: Er hat einen Brief ___. (schreiben)", "geschrieben"],
      ["Ergänzen Sie: Wir sind früh ___. (aufstehen)", "aufgestanden"],
      ["Ergänzen Sie: Sie hat das Zimmer ___. (aufräumen)", "aufgeräumt"],
    ],
  },
  {
    slug: "sentence-structure/dass-das", title: "Dass or das", group: "Sentence structure", tag: "RS",
    summary: "A conjunction versus an article or pronoun.",
    rule: "Dass introduces a subordinate clause and sends its conjugated verb to the end. Das can be an article, demonstrative pronoun or relative pronoun. A das relative clause also has final verb position, so verb position alone does not distinguish them.",
    rows: [
      ["Ich hoffe, ___ du Zeit hast.", "dass", ["das", "dass", "den"]],
      ["___ Buch liegt im Regal.", "Das", ["Dass", "Der", "Das"]],
      ["Das ist das Fahrrad, ___ ich suche.", "das", ["dass", "das", "dem"]],
      ["Sie sagt, ___ der Laden offen ist.", "dass"],
      ["Ich weiß nicht, ob ___ stimmt.", "das"],
      ["Wir finden, ___ die Wohnung schön ist.", "dass"],
      ["Verbinden Sie mit dass: Ich glaube. Er kommt heute.", "Ich glaube, dass er heute kommt."],
      ["Ergänzen Sie beide Wörter: Ich finde, ___ ___ Hemd gut passt.", ["dass", "das"]],
      ["Verbinden Sie mit dass: Sie hofft. Das Wetter wird besser.", "Sie hofft, dass das Wetter besser wird."],
    ],
  },
  {
    slug: "sentence-structure/answering-questions", title: "Answering questions", group: "Sentence structure", tag: "VP",
    summary: "Match the question word to the requested information.",
    rule: "Wer asks about a person, wann about time, wo about location, wohin about destination, and warum about a reason. A full answer normally uses main-clause verb-second order. Answer a negative yes/no question with doch when contradicting it.",
    rows: [
      ["Wann beginnt der Kurs?", "Um neun Uhr.", ["Im Raum zwei.", "Um neun Uhr.", "Mit dem Bus."]],
      ["Wo wohnst du?", "In Bonn.", ["Nach Bonn.", "Morgen.", "In Bonn."]],
      ["Du kommst nicht mit? – ___, ich komme mit.", "Doch", ["Nein", "Doch", "Nicht"]],
      ["Ergänzen Sie das Fragewort: ___ fährst du? – Nach Wien.", "Wohin"],
      ["Ergänzen Sie das Fragewort: ___ kommt zu Besuch? – Meine Schwester.", "Wer"],
      ["Ergänzen Sie das Fragewort: ___ bleibst du zu Hause? – Weil ich krank bin.", "Warum"],
      ["Antworten Sie als ganzer Satz: Wann lernst du? (ich / am Abend / lernen)", "Ich lerne am Abend."],
      ["Antworten Sie als ganzer Satz: Wohin fährt er? (er / nach Graz / fahren)", "Er fährt nach Graz."],
      ["Antworten Sie als ganzer Satz: Mit wem sprichst du? (ich / mit meiner Kollegin / sprechen)", "Ich spreche mit meiner Kollegin."],
    ],
  },
  {
    slug: "conjunctions/subordinate", title: "Subordinate conjunctions", group: "Conjunctions", tag: "VP",
    summary: "Final verb position after weil, dass, wenn and ob.",
    rule: "A subordinate clause introduced by weil, dass, wenn or ob puts its conjugated verb last and is separated by a comma. When that clause comes first, the following main clause starts with its conjugated verb: Wenn ich Zeit habe, komme ich.",
    rows: [
      ["Ich bleibe zu Hause, weil ich krank ___.", "bin", ["ich bin", "bin", "bist"]],
      ["Wenn es regnet, ___ wir drinnen.", "bleiben", ["wir bleiben", "bleiben wir", "bleiben"]],
      ["Er fragt, ob du morgen ___.", "kommst", ["du kommst", "kommst", "kommen"]],
      ["Ich hoffe, dass er Zeit ___. (haben)", "hat"],
      ["Weil ich müde bin, ___ ich früh ins Bett. (gehen)", "gehe"],
      ["Sie fragt, ob der Laden offen ___. (sein)", "ist"],
      ["Verbinden Sie mit weil: Ich lerne Deutsch. Ich wohne in Köln.", "Ich lerne Deutsch, weil ich in Köln wohne."],
      ["Beginnen Sie mit wenn: Ich habe Zeit. Ich besuche dich.", "Wenn ich Zeit habe, besuche ich dich."],
      ["Verbinden Sie mit dass: Sie sagt. Der Zug kommt später.", "Sie sagt, dass der Zug später kommt."],
    ],
  },
  {
    slug: "conjunctions/dass-weil", title: "Dass or weil", group: "Conjunctions", tag: "VP",
    summary: "Reported content versus a reason.",
    rule: "Dass introduces the content of a thought, statement or feeling. Weil introduces a reason. Both use a comma and final verb position. Ask whether the clause tells you what someone says/thinks or why something happens.",
    rows: [
      ["Ich glaube, ___ der Bus gleich kommt.", "dass", ["weil", "dass", "denn"]],
      ["Ich gehe zu Fuß, ___ mein Fahrrad kaputt ist.", "weil", ["dass", "denn", "weil"]],
      ["Sie sagt, ___ sie morgen arbeitet.", "dass", ["weil", "dass", "obwohl"]],
      ["Wir bleiben drinnen, ___ es kalt ist.", "weil"],
      ["Er findet, ___ die Wohnung zu teuer ist.", "dass"],
      ["Ich esse etwas, ___ ich Hunger habe.", "weil"],
      ["Verbinden Sie mit weil: Er nimmt den Bus. Sein Auto ist kaputt.", "Er nimmt den Bus, weil sein Auto kaputt ist."],
      ["Verbinden Sie mit dass: Ich denke. Sie kommt später.", "Ich denke, dass sie später kommt."],
      ["Verbinden Sie mit weil: Wir lernen zusammen. Das macht Spaß.", "Wir lernen zusammen, weil das Spaß macht."],
    ],
  },
  {
    slug: "conjunctions/dass-ob", title: "Dass or ob", group: "Conjunctions", tag: "VP",
    summary: "Known content versus an indirect yes/no question.",
    rule: "Dass introduces stated content. Ob introduces an indirect yes/no question: Ich weiß nicht, ob der Laden offen ist. Both send the conjugated verb to the end. Indirect W-questions keep their question word instead of adding ob.",
    rows: [
      ["Ich weiß nicht, ___ der Zug pünktlich ist.", "ob", ["dass", "ob", "weil"]],
      ["Sie sagt, ___ sie morgen Zeit hat.", "dass", ["ob", "weil", "dass"]],
      ["Er fragt, ___ du mitkommst.", "ob", ["dass", "ob", "denn"]],
      ["Wir hoffen, ___ das Wetter gut bleibt.", "dass"],
      ["Kannst du mir sagen, ___ die Bank heute offen ist?", "ob"],
      ["Ich weiß, ___ das Geschäft um neun öffnet.", "dass"],
      ["Machen Sie eine indirekte Frage: Ist der Platz frei? (Ich möchte wissen, ...)", "Ich möchte wissen, ob der Platz frei ist."],
      ["Verbinden Sie mit dass: Sie erklärt. Der Kurs beginnt später.", "Sie erklärt, dass der Kurs später beginnt."],
      ["Machen Sie eine indirekte Frage: Kommt er heute? (Ich frage mich, ...)", "Ich frage mich, ob er heute kommt."],
    ],
  },
  {
    slug: "conjunctions/als-wenn-wann", title: "Als, wenn or wann", group: "Conjunctions", tag: "VP",
    summary: "Single past events, repeated conditions and time questions.",
    rule: "Als introduces a single event or period in the past. Wenn introduces repeated situations or conditions in present, future or past. Wann asks at what time, directly or indirectly: Ich weiß nicht, wann der Zug kommt.",
    rows: [
      ["___ ich ein Kind war, wohnte ich in Bremen.", "Als", ["Wann", "Als", "Wenn"]],
      ["___ ich frei habe, gehe ich oft schwimmen.", "Wenn", ["Als", "Wann", "Wenn"]],
      ["Weißt du, ___ der Kurs beginnt?", "wann", ["wenn", "wann", "als"]],
      ["___ wir gestern ankamen, war es schon dunkel.", "Als"],
      ["Ruf mich an, ___ du Zeit hast.", "wenn"],
      ["___ fährst du in den Urlaub?", "Wann"],
      ["Beginnen Sie mit als: Ich war zehn. Ich bekam mein erstes Fahrrad.", "Als ich zehn war, bekam ich mein erstes Fahrrad."],
      ["Beginnen Sie mit wenn: Es regnet. Ich nehme den Bus.", "Wenn es regnet, nehme ich den Bus."],
      ["Machen Sie eine indirekte Frage: Wann kommt der Zug? (Ich weiß nicht, ...)", "Ich weiß nicht, wann der Zug kommt."],
    ],
  },
  {
    slug: "adjectives/endings", title: "Adjective endings", group: "Adjectives", tag: "KA",
    summary: "Everyday descriptions after definite and indefinite articles.",
    rule: "Adjective endings depend on article, case, gender and number. Compare der rote Mantel, ein roter Mantel, den roten Mantel, einen roten Mantel, mit dem roten Mantel. Use the whole noun phrase, not the adjective alone, to choose an ending.",
    rows: [
      ["Der ___ Mantel ist teuer. (rot)", "rote", ["roter", "rote", "roten"]],
      ["Ich suche einen ___ Pullover. (warm)", "warmen", ["warmer", "warme", "warmen"]],
      ["Sie trägt ein ___ Kleid. (blau)", "blaues", ["blauen", "blaues", "blaue"]],
      ["Wir wohnen in einer ___ Wohnung. (klein)", "kleinen"],
      ["Das ___ Brot schmeckt gut. (frisch)", "frische"],
      ["Ich nehme die ___ Schuhe. (schwarz)", "schwarzen"],
      ["Ergänzen Sie: Ein ___ Mann hilft einer ___ Frau. (nett; alt)", ["netter", "alten"]],
      ["Ordnen Sie mit richtigen Endungen: ich / kaufe / ein / rot / Hemd.", "Ich kaufe ein rotes Hemd."],
      ["Ordnen Sie mit richtigen Endungen: sie / fährt / mit / der / neu / Bus.", "Sie fährt mit dem neuen Bus."],
    ],
  },
  {
    slug: "adjectives/comparisons", title: "Comparative and superlative", group: "Adjectives", tag: "VF",
    summary: "Compare people, things and preferences with als and wie.",
    rule: "Comparatives often add -er and may change the vowel: groß → größer. Use als for inequality and so ... wie for equality. Adverbial superlatives use am ...-sten. Frequent irregular forms include gut → besser → am besten and gern → lieber → am liebsten.",
    rows: [
      ["Dieser Koffer ist ___ als meiner. (klein)", "kleiner", ["klein", "kleiner", "kleinsten"]],
      ["Sie ist so groß ___ ihr Bruder.", "wie", ["als", "denn", "wie"]],
      ["Ich trinke ___ Tee als Kaffee. (gern)", "lieber", ["gerner", "lieber", "liebsten"]],
      ["Heute ist es ___ als gestern. (warm)", "wärmer"],
      ["Dieser Weg ist am ___. (kurz)", "kürzesten"],
      ["Deutsch gefällt mir am ___. (gut)", "besten"],
      ["Ordnen Sie: mein Zimmer / ist / groß / als / dein Zimmer. (Komparativ)", "Mein Zimmer ist größer als dein Zimmer."],
      ["Ordnen Sie: sie / fährt / gern / mit dem Zug. (Superlativ)", "Sie fährt am liebsten mit dem Zug."],
      ["Ergänzen Sie: Der Bus ist ___, aber der Zug ist am ___. (schnell; schnell)", ["schneller", "schnellsten"]],
    ],
  },
  {
    slug: "requests/polite-advice", title: "Polite requests and advice", group: "Requests and advice", tag: "VF",
    summary: "Use könnte, sollte and würde in practical situations.",
    rule: "Könnten Sie ...? makes a polite request. Du solltest ... gives advice. Ich würde gern ... expresses a wish. The other verb is an infinitive at the end. Use these practical phrases without treating every Konjunktiv II pattern as a core A2 requirement.",
    rows: [
      ["___ Sie mir bitte helfen?", "Könnten", ["Könntest", "Könnten", "Könnte"]],
      ["Du ___ mehr schlafen. (Rat)", "solltest", ["sollte", "sollten", "solltest"]],
      ["Ich ___ gern einen Termin vereinbaren.", "würde", ["wurde", "würde", "werden"]],
      ["Wir ___ heute spazieren gehen. (Vorschlag mit könnte)", "könnten"],
      ["Ihr ___ die Wörter wiederholen. (Rat mit sollen)", "solltet"],
      ["___ du bitte das Fenster schließen? (höflich mit können)", "Könntest"],
      ["Formulieren Sie höflich mit könnten: Helfen Sie mir bitte.", "Könnten Sie mir bitte helfen?"],
      ["Geben Sie einen Rat mit sollte: Er lernt vor der Prüfung zu wenig.", "Er sollte vor der Prüfung mehr lernen."],
      ["Formulieren Sie einen Wunsch mit würde: Ich möchte einen Kaffee trinken.", "Ich würde gern einen Kaffee trinken."],
    ],
  },
];

const keys = ["a", "b", "c"];
const rank: Record<Level, number> = { easy: 0, medium: 1, hard: 2 };
const casesEnd = core.findIndex((topic) => topic.group !== "Cases");
const topics: Topic[] = [...core.slice(0, casesEnd), ...PREPOSITION_TOPICS, ...core.slice(casesEnd)];

function toItem(topic: Topic, index: number, level: Level, [prompt, answer, options]: Row): Item {
  const sets = typeof answer === "string" ? answer.split("|").map((variant) => [variant]) : [answer];
  const answers = sets[0] ?? [];
  const blanks = (prompt.match(/___/g) ?? []).length;
  const slug = topic.slug.replaceAll("/", "-");
  if (blanks > 1 && answers.length !== blanks) throw new Error(`Invalid grammar exercise layout: ${slug}-${index + 1}`);
  if (options && (typeof answer !== "string" || sets.length > 1 || !options.includes(answer) || new Set(options).size !== options.length)) throw new Error(`Invalid grammar choices: ${slug}-${index + 1}`);
  return {
    id: `gr-${slug}-${index + 1}`, n: index + 1, group: "Grammar", difficulty: level,
    prompt, kind: options ? "choice" : "text", blanks: options ? 0 : blanks, capStart: !options && prompt.startsWith("___"),
    ...(options ? { options: options.map((label, option) => ({ key: keys[option] ?? String(option), label })), correct: keys[options.indexOf(String(answer))] } : {}),
    answers: sets, display: answers.join(" / "), tag: topic.tag,
    hint: topic.rule, rule: topic.rule,
  };
}

export function buildGrammarTopic(topic: Topic, level: string, lesson: GrammarLesson | null, more: ExtraRow[] = [], source: string | null = null): GrammarTopic {
  const third = topic.rows.length / 3;
  const base = topic.rows.map((row, index) => toItem(topic, index, index < third ? "easy" : index < third * 2 ? "medium" : "hard", row));
  const extra = more.map(([difficulty, ...row], index) => toItem(topic, topic.rows.length + index, difficulty, row));
  const items = [...base, ...extra]
    .sort((a, b) => rank[a.difficulty ?? "hard"] - rank[b.difficulty ?? "hard"])
    .map((item, index) => ({ ...item, n: index + 1 }));
  if (items.length !== 15 || !Number.isInteger(third)) throw new Error(`Grammar topic needs 15 exercises: ${topic.slug}`);
  return { slug: topic.slug, title: topic.title, group: topic.group, level, summary: topic.summary, rule: topic.rule, source, lesson, items };
}

export function createGrammarTopics(): GrammarTopic[] {
  return topics.map((topic) => buildGrammarTopic(
    topic,
    "A2",
    LESSONS[topic.slug] ?? null,
    MORE_ROWS[topic.slug],
    ["Adjectives", "Requests and advice", "Prepositions"].includes(topic.group) ? null : `https://studygerman.io/exercises/grammar/${topic.slug}`,
  ));
}

export function addGrammarPractice(course: Course): void {
  course.grammar = createGrammarTopics();
  const overview = course.docs.find((doc) => doc.slug === "grammatik");
  if (overview) {
    overview.title = "Grammar exercises";
    overview.blocks = [
      { kind: "p", text: [{ t: "Choose an A2 grammar topic and practise at your own pace. Each topic explains the rule with translated examples, shows it in a table or picture, lists common mistakes and ends with 15 exercises from easy to hard." }] },
    ];
  }
}