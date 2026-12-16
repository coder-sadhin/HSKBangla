import type common from "@ohos:app.ability.common";
import preferences from "@ohos:data.preferences";
export class LearningStore {
    private static readonly STORE_NAME: string = 'hsk_bangla_learning';
    private static readonly FAVORITES_KEY: string = 'favorite_words';
    private static readonly LEARNED_KEY: string = 'learned_words';
    private static readonly RECENT_KEY: string = 'recent_words';
    private static readonly RECENT_LIMIT: number = 8;
    private static instance: LearningStore = new LearningStore();
    private favoriteKeys: string[] = [];
    private learnedKeys: string[] = [];
    private recentKeys: string[] = [];
    private initialized: boolean = false;
    static getInstance(): LearningStore {
        return LearningStore.instance;
    }
    initialize(context: common.UIAbilityContext): void {
        if (this.initialized) {
            return;
        }
        const store = this.getStore(context);
        this.favoriteKeys = this.readKeys(store, LearningStore.FAVORITES_KEY);
        this.learnedKeys = this.readKeys(store, LearningStore.LEARNED_KEY);
        this.recentKeys = this.readKeys(store, LearningStore.RECENT_KEY);
        this.initialized = true;
    }
    getFavoriteKeys(context: common.UIAbilityContext): string[] {
        this.initialize(context);
        return this.favoriteKeys.slice();
    }
    getLearnedKeys(context: common.UIAbilityContext): string[] {
        this.initialize(context);
        return this.learnedKeys.slice();
    }
    getRecentKeys(context: common.UIAbilityContext): string[] {
        this.initialize(context);
        return this.recentKeys.slice();
    }
    isFavorite(context: common.UIAbilityContext, key: string): boolean {
        this.initialize(context);
        return this.favoriteKeys.includes(key);
    }
    isLearned(context: common.UIAbilityContext, key: string): boolean {
        this.initialize(context);
        return this.learnedKeys.includes(key);
    }
    async toggleFavorite(context: common.UIAbilityContext, key: string): Promise<string[]> {
        this.initialize(context);
        this.favoriteKeys = this.toggleKey(this.favoriteKeys, key);
        await this.saveKeys(context, LearningStore.FAVORITES_KEY, this.favoriteKeys);
        return this.favoriteKeys.slice();
    }
    async toggleLearned(context: common.UIAbilityContext, key: string): Promise<string[]> {
        this.initialize(context);
        this.learnedKeys = this.toggleKey(this.learnedKeys, key);
        await this.saveKeys(context, LearningStore.LEARNED_KEY, this.learnedKeys);
        return this.learnedKeys.slice();
    }
    async addRecent(context: common.UIAbilityContext, key: string): Promise<string[]> {
        this.initialize(context);
        this.recentKeys = this.recentKeys.filter((recentKey: string) => recentKey !== key);
        this.recentKeys.unshift(key);
        this.recentKeys = this.recentKeys.slice(0, LearningStore.RECENT_LIMIT);
        await this.saveKeys(context, LearningStore.RECENT_KEY, this.recentKeys);
        return this.recentKeys.slice();
    }
    private toggleKey(keys: string[], key: string): string[] {
        const updated = keys.slice();
        const index = updated.indexOf(key);
        if (index >= 0) {
            updated.splice(index, 1);
        }
        else {
            updated.push(key);
        }
        return updated;
    }
    private getStore(context: common.UIAbilityContext): preferences.Preferences {
        return preferences.getPreferencesSync(context, { name: LearningStore.STORE_NAME });
    }
    private readKeys(store: preferences.Preferences, key: string): string[] {
        const value = store.getSync(key, '[]') as string;
        return JSON.parse(value) as string[];
    }
    private async saveKeys(context: common.UIAbilityContext, key: string, values: string[]): Promise<void> {
        const store = this.getStore(context);
        store.putSync(key, JSON.stringify(values));
        await store.flush();
    }
}
