export const answerLetters = ['A', 'B', 'C', 'D'] as const
export type Answer = (typeof answerLetters)[number]

export function getResult(answers: readonly [Answer, Answer, Answer]): Answer {
  const points: Record<Answer, number> = { A: 0, B: 0, C: 0, D: 0 }

  for (const answer of answers) {
    points[answer] += 1
  }

  // If all three answers differ, the response to question 3 breaks the tie.
  return answers.reduce(
    (winner, answer) => points[answer] > points[winner] ? answer : winner,
    answers[2],
  )
}
