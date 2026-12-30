import type { Practice } from "../build.ts";

const DISCUSS = {
  task: "Lesen Sie die zwei Meinungen. Berichten Sie kurz darüber, sagen Sie dann Ihre eigene Meinung und erzählen Sie von Ihren Erfahrungen.",
  taskEn: "Sum up both opinions, then give your own and add an example from your life. Speak for two minutes, with a partner if you can.",
  phrases: [["In den Texten geht es um …", "The texts are about …"], ["… ist der Meinung, dass …", "… thinks that …"], ["… sieht das anders: …", "… sees it differently: …"], ["Ich bin auch dieser Meinung, weil …", "I agree, because …"], ["Da bin ich anderer Meinung.", "I disagree."], ["Ich habe die Erfahrung gemacht, dass …", "In my experience …"], ["Wie sehen Sie das?", "What do you think?"]] as [string, string][],
};

const PLAN = {
  taskEn: "Make suggestions, react to your partner and agree on a plan. Practising alone? Play both roles.",
  phrases: [["Ich schlage vor, dass wir …", "I suggest that we …"], ["Wie wäre es, wenn wir …?", "How about if we …?"], ["Das ist eine gute Idee, aber …", "That's a good idea, but …"], ["Ich finde es besser, wenn …", "I think it's better if …"], ["Könntest du dich um … kümmern?", "Could you take care of …?"], ["Einverstanden!", "Agreed!"], ["Dann machen wir es so!", "Then let's do it like that!"]] as [string, string][],
};

export const discuss = (topic: string, opinions: string[], model: string): Practice["speaking"] => ({ ...DISCUSS, title: `Discuss a topic: ${topic}`, points: opinions, model: [model] });

export const plan = (topic: string, situation: string, points: string[], model: string[]): Practice["speaking"] => ({ ...PLAN, title: `Plan something together: ${topic}`, task: `${situation} Planen Sie gemeinsam und einigen Sie sich.`, points, model });
