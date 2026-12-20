import type { Level, McqExercise } from './types';

export interface PlacementQuestion extends McqExercise {
  level: Level;
}

const q = (level: Level, n: number, prompt: string, options: string[], answer: number, explain: string): PlacementQuestion => ({
  id: `placement#${level}-${n}`, type: 'mcq', level, prompt, options, answer, explain
});

/** 6 questions par niveau, de A1 à B2. */
export const PLACEMENT: PlacementQuestion[] = [
  q('A1', 1, 'My brother ___ a student.', ['are', 'is', 'am', 'be'], 1, "he/she/it → **is**."),
  q('A1', 2, 'I have ___ appointment at 3.', ['a', 'an', 'the', '(rien)'], 1, "Son voyelle → **an**."),
  q('A1', 3, 'She ___ in a bank.', ['work', 'works', 'is work', 'working'], 1, "Présent simple, she → **works**."),
  q('A1', 4, '___ you like coffee?', ['Are', 'Does', 'Do', 'Is'], 2, "Question au présent simple avec you → **Do**."),
  q('A1', 5, 'This is Anna and ___ husband.', ['his', 'her', 'its', 'their'], 1, "Anna = elle → **her**."),
  q('A1', 6, 'Listen! The baby ___ .', ['cries', 'is crying', 'cry', 'crying'], 1, "Action en cours → **is crying**."),
  q('A2', 1, 'We ___ to Spain last summer.', ['go', 'have gone', 'went', 'were go'], 2, "Moment précis passé → prétérit : **went**."),
  q('A2', 2, "I didn't ___ him at the party.", ['saw', 'see', 'seen', 'seeing'], 1, "didn't + verbe de base : **see**."),
  q('A2', 3, 'This phone is ___ than my old one.', ['more good', 'gooder', 'better', 'best'], 2, "good → **better**."),
  q('A2', 4, 'How ___ information do you need?', ['many', 'much', 'few', 'lot'], 1, "information est indénombrable → **much**."),
  q('A2', 5, "It's free, you ___ pay.", ["mustn't", "don't have to", "haven't", "shouldn't to"], 1, "Pas d'obligation → **don't have to**."),
  q('A2', 6, "I've decided: I ___ study in Ireland.", ['will', "'m going to", 'study', 'would'], 1, "Projet déjà décidé → **going to**."),
  q('B1', 1, 'I ___ here since 2021.', ['work', 'am working', 'have worked', 'worked'], 2, "« depuis » + action qui continue → present perfect : **have worked**."),
  q('B1', 2, 'Have you ever ___ to Canada?', ['went', 'been', 'go', 'gone to'], 1, "Expérience → have **been** to."),
  q('B1', 3, 'If it ___ tomorrow, we will stay home.', ['will rain', 'rains', 'rained', 'raining'], 1, "if + présent : **rains**."),
  q('B1', 4, 'The emails ___ every morning.', ['are sent', 'are send', 'sent', 'is sent'], 0, "Passif présent, pluriel → **are sent**."),
  q('B1', 5, "I'm looking forward to ___ you.", ['meet', 'meeting', 'met', 'be meeting'], 1, "look forward to + **-ing**."),
  q('B1', 6, 'I was cooking when the phone ___ .', ['was ringing', 'rang', 'rings', 'has rung'], 1, "Action courte qui interrompt → prétérit : **rang**."),
  q('B2', 1, 'If I ___ you, I would take the job.', ['am', 'was being', 'were', 'would be'], 2, "**If I were you**."),
  q('B2', 2, 'If she had left earlier, she ___ the train.', ['would catch', 'would have caught', 'had caught', 'caught'], 1, "3e conditionnel → **would have caught**."),
  q('B2', 3, 'He told me that he ___ tired.', ['is', 'was', 'were', 'has been'], 1, "Discours indirect : recul du présent → **was**."),
  q('B2', 4, '___ the bad weather, the event was a success.', ['Although', 'Despite', 'However', 'Even though'], 1, "Suivi d'un nom → **Despite**."),
  q('B2', 5, 'Can you tell me where ___ ?', ['is the office', 'the office is', 'does the office', 'the office does'], 1, "Question indirecte → ordre sujet + verbe : **the office is**."),
  q('B2', 6, 'She ___ me she would call back.', ['said', 'told', 'say', 'said to'], 1, "tell + personne → **told** me.")
];

/**
 * Niveau = le plus haut niveau où l'on a au moins 4/6 bonnes réponses,
 * à condition d'avoir aussi réussi les niveaux inférieurs. Sinon : débutant (null).
 */
export function placementLevel(correctByLevel: Record<Level, number>): Level | null {
  const order: Level[] = ['A1', 'A2', 'B1', 'B2'];
  let reached: Level | null = null;
  for (const l of order) {
    if ((correctByLevel[l] ?? 0) >= 4) reached = l;
    else break;
  }
  return reached;
}
