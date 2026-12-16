import type { HskWord, QuizQuestion } from './HskWord';
export class QuizGenerator {
    static generate(words: HskWord[], questionCount: number = 10): QuizQuestion[] {
        if (words.length < 4) {
            return [];
        }
        const selectedWords = QuizGenerator.shuffleWords(words).slice(0, Math.min(questionCount, words.length));
        return selectedWords.map((word: HskWord): QuizQuestion => {
            const candidates = QuizGenerator.shuffleWords(words.filter((item: HskWord) => item.key !== word.key && item.english !== word.english));
            const distractors: string[] = [];
            for (const candidate of candidates) {
                if (!distractors.includes(candidate.english)) {
                    distractors.push(candidate.english);
                }
                if (distractors.length === 3) {
                    break;
                }
            }
            const options = QuizGenerator.shuffleStrings([word.english].concat(distractors));
            return {
                word: word,
                options: options,
                correctIndex: options.indexOf(word.english)
            };
        });
    }
    private static shuffleWords(words: HskWord[]): HskWord[] {
        const shuffled = words.slice();
        for (let index = shuffled.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            const current = shuffled[index];
            shuffled[index] = shuffled[randomIndex];
            shuffled[randomIndex] = current;
        }
        return shuffled;
    }
    private static shuffleStrings(values: string[]): string[] {
        const shuffled = values.slice();
        for (let index = shuffled.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            const current = shuffled[index];
            shuffled[index] = shuffled[randomIndex];
            shuffled[randomIndex] = current;
        }
        return shuffled;
    }
}
