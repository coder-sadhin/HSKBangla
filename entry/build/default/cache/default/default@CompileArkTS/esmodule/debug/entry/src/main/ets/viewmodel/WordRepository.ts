import type common from "@ohos:app.ability.common";
import util from "@ohos:util";
import type { CategorySummary, HskWord, RawHskWord } from './HskWord';
export class WordRepository {
    private static instance: WordRepository = new WordRepository();
    private words: HskWord[] = [];
    private loadPromise: Promise<HskWord[]> | null = null;
    static getInstance(): WordRepository {
        return WordRepository.instance;
    }
    load(context: common.UIAbilityContext): Promise<HskWord[]> {
        if (this.words.length > 0) {
            return Promise.resolve(this.words);
        }
        if (this.loadPromise !== null) {
            return this.loadPromise;
        }
        const loadPromise = this.loadWords(context);
        this.loadPromise = loadPromise;
        return loadPromise;
    }
    private async loadWords(context: common.UIAbilityContext): Promise<HskWord[]> {
        try {
            const hsk1 = await this.readLevel(context, 'hsk1.json', 'HSK1');
            const hsk2 = await this.readLevel(context, 'hsk2.json', 'HSK2');
            this.words = hsk1.concat(hsk2);
            return this.words;
        }
        finally {
            this.loadPromise = null;
        }
    }
    getWords(level: string = ''): HskWord[] {
        if (level.length === 0) {
            return this.words;
        }
        return this.words.filter((item: HskWord) => item.level === level);
    }
    getWord(level: string, id: number): HskWord | undefined {
        return this.words.find((item: HskWord) => item.level === level && item.id === id);
    }
    getCategories(level: string): CategorySummary[] {
        const categories: CategorySummary[] = [];
        this.getWords(level).forEach((item: HskWord) => {
            const existing = categories.find((category: CategorySummary) => category.name === item.category);
            if (existing) {
                existing.count += 1;
            }
            else {
                categories.push({ name: item.category, count: 1 });
            }
        });
        return categories;
    }
    filterWords(level: string, category: string, query: string): HskWord[] {
        const normalizedQuery = WordRepository.normalize(query);
        return this.getWords(level).filter((item: HskWord) => {
            const matchesCategory = category.length === 0 || category === 'All' || item.category === category;
            if (!matchesCategory) {
                return false;
            }
            if (normalizedQuery.length === 0) {
                return true;
            }
            const searchable = `${item.word} ${item.pinyin} ${item.english} ${item.bangla}`;
            return WordRepository.normalize(searchable).includes(normalizedQuery);
        });
    }
    getFavorites(favoriteKeys: string[]): HskWord[] {
        return this.words.filter((item: HskWord) => favoriteKeys.includes(item.key));
    }
    getRecentWords(recentKeys: string[]): HskWord[] {
        const recentWords: HskWord[] = [];
        recentKeys.forEach((key: string) => {
            const word = this.words.find((item: HskWord) => item.key === key);
            if (word) {
                recentWords.push(word);
            }
        });
        return recentWords;
    }
    getDailyWord(): HskWord | undefined {
        if (this.words.length === 0) {
            return undefined;
        }
        const now = new Date();
        const dayNumber = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000);
        return this.words[dayNumber % this.words.length];
    }
    static normalize(value: string): string {
        return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    private async readLevel(context: common.UIAbilityContext, fileName: string, level: string): Promise<HskWord[]> {
        const content = await context.resourceManager.getRawFileContent(fileName);
        const decoder = util.TextDecoder.create('utf-8');
        const json = decoder.decodeToString(content);
        const rawWords = JSON.parse(json) as RawHskWord[];
        return rawWords.map((item: RawHskWord): HskWord => {
            return {
                id: item.id,
                word: item.word,
                pinyin: item.pinyin,
                english: item.english,
                bangla: item.bangla,
                category: item.category,
                level: level,
                key: `${level}-${item.id}`
            };
        });
    }
}
