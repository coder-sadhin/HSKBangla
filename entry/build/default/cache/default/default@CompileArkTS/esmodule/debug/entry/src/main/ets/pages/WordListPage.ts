if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface WordListPage_Params {
    level?: string;
    category?: string;
    searchValue?: string;
    favoritesOnly?: boolean;
    savedOnly?: boolean;
    sortMode?: number;
    words?: HskWord[];
    favoriteKeys?: string[];
    isLoading?: boolean;
    loadError?: string;
    showBack?: boolean;
    repository?: WordRepository;
    learningStore?: LearningStore;
    dataReady?: boolean;
}
import type common from "@ohos:app.ability.common";
import router from "@ohos:router";
import { AppRoutes } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import type { WordListParams } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
import { BottomNav } from "@normalized:N&&&entry/src/main/ets/view/common/BottomNav&";
import { PageHeader } from "@normalized:N&&&entry/src/main/ets/view/common/PageHeader&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/view/common/StateView&";
import { WordRow } from "@normalized:N&&&entry/src/main/ets/view/common/WordRow&";
import type { HskWord } from '../viewmodel/HskWord';
import { LearningStore } from "@normalized:N&&&entry/src/main/ets/viewmodel/LearningStore&";
import { WordRepository } from "@normalized:N&&&entry/src/main/ets/viewmodel/WordRepository&";
class WordListPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__level = new ObservedPropertySimplePU('HSK1', this, "level");
        this.__category = new ObservedPropertySimplePU('All', this, "category");
        this.__searchValue = new ObservedPropertySimplePU('', this, "searchValue");
        this.__favoritesOnly = new ObservedPropertySimplePU(false, this, "favoritesOnly");
        this.__savedOnly = new ObservedPropertySimplePU(false, this, "savedOnly");
        this.__sortMode = new ObservedPropertySimplePU(0, this, "sortMode");
        this.__words = new ObservedPropertyObjectPU([], this, "words");
        this.__favoriteKeys = new ObservedPropertyObjectPU([], this, "favoriteKeys");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.__loadError = new ObservedPropertySimplePU('', this, "loadError");
        this.__showBack = new ObservedPropertySimplePU(true, this, "showBack");
        this.repository = WordRepository.getInstance();
        this.learningStore = LearningStore.getInstance();
        this.dataReady = false;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: WordListPage_Params) {
        if (params.level !== undefined) {
            this.level = params.level;
        }
        if (params.category !== undefined) {
            this.category = params.category;
        }
        if (params.searchValue !== undefined) {
            this.searchValue = params.searchValue;
        }
        if (params.favoritesOnly !== undefined) {
            this.favoritesOnly = params.favoritesOnly;
        }
        if (params.savedOnly !== undefined) {
            this.savedOnly = params.savedOnly;
        }
        if (params.sortMode !== undefined) {
            this.sortMode = params.sortMode;
        }
        if (params.words !== undefined) {
            this.words = params.words;
        }
        if (params.favoriteKeys !== undefined) {
            this.favoriteKeys = params.favoriteKeys;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.loadError !== undefined) {
            this.loadError = params.loadError;
        }
        if (params.showBack !== undefined) {
            this.showBack = params.showBack;
        }
        if (params.repository !== undefined) {
            this.repository = params.repository;
        }
        if (params.learningStore !== undefined) {
            this.learningStore = params.learningStore;
        }
        if (params.dataReady !== undefined) {
            this.dataReady = params.dataReady;
        }
    }
    updateStateVars(params: WordListPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__level.purgeDependencyOnElmtId(rmElmtId);
        this.__category.purgeDependencyOnElmtId(rmElmtId);
        this.__searchValue.purgeDependencyOnElmtId(rmElmtId);
        this.__favoritesOnly.purgeDependencyOnElmtId(rmElmtId);
        this.__savedOnly.purgeDependencyOnElmtId(rmElmtId);
        this.__sortMode.purgeDependencyOnElmtId(rmElmtId);
        this.__words.purgeDependencyOnElmtId(rmElmtId);
        this.__favoriteKeys.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__loadError.purgeDependencyOnElmtId(rmElmtId);
        this.__showBack.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__level.aboutToBeDeleted();
        this.__category.aboutToBeDeleted();
        this.__searchValue.aboutToBeDeleted();
        this.__favoritesOnly.aboutToBeDeleted();
        this.__savedOnly.aboutToBeDeleted();
        this.__sortMode.aboutToBeDeleted();
        this.__words.aboutToBeDeleted();
        this.__favoriteKeys.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        this.__loadError.aboutToBeDeleted();
        this.__showBack.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __level: ObservedPropertySimplePU<string>;
    get level() {
        return this.__level.get();
    }
    set level(newValue: string) {
        this.__level.set(newValue);
    }
    private __category: ObservedPropertySimplePU<string>;
    get category() {
        return this.__category.get();
    }
    set category(newValue: string) {
        this.__category.set(newValue);
    }
    private __searchValue: ObservedPropertySimplePU<string>;
    get searchValue() {
        return this.__searchValue.get();
    }
    set searchValue(newValue: string) {
        this.__searchValue.set(newValue);
    }
    private __favoritesOnly: ObservedPropertySimplePU<boolean>;
    get favoritesOnly() {
        return this.__favoritesOnly.get();
    }
    set favoritesOnly(newValue: boolean) {
        this.__favoritesOnly.set(newValue);
    }
    private __savedOnly: ObservedPropertySimplePU<boolean>;
    get savedOnly() {
        return this.__savedOnly.get();
    }
    set savedOnly(newValue: boolean) {
        this.__savedOnly.set(newValue);
    }
    private __sortMode: ObservedPropertySimplePU<number>;
    get sortMode() {
        return this.__sortMode.get();
    }
    set sortMode(newValue: number) {
        this.__sortMode.set(newValue);
    }
    private __words: ObservedPropertyObjectPU<HskWord[]>;
    get words() {
        return this.__words.get();
    }
    set words(newValue: HskWord[]) {
        this.__words.set(newValue);
    }
    private __favoriteKeys: ObservedPropertyObjectPU<string[]>;
    get favoriteKeys() {
        return this.__favoriteKeys.get();
    }
    set favoriteKeys(newValue: string[]) {
        this.__favoriteKeys.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private __loadError: ObservedPropertySimplePU<string>;
    get loadError() {
        return this.__loadError.get();
    }
    set loadError(newValue: string) {
        this.__loadError.set(newValue);
    }
    private __showBack: ObservedPropertySimplePU<boolean>;
    get showBack() {
        return this.__showBack.get();
    }
    set showBack(newValue: boolean) {
        this.__showBack.set(newValue);
    }
    private repository: WordRepository;
    private learningStore: LearningStore;
    private dataReady: boolean;
    aboutToAppear(): void {
        const params = router.getParams() as WordListParams;
        if (params) {
            this.level = params.level ?? '';
            this.category = params.category ?? 'All';
            this.searchValue = params.query ?? '';
            this.favoritesOnly = params.favoritesOnly ?? false;
            this.showBack = !(params.tabRoot ?? false);
        }
        this.loadData();
    }
    onPageShow(): void {
        if (this.dataReady) {
            this.refreshFavorites();
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor(AppTheme.BACKGROUND);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING, top: 8 });
            Column.layoutWeight(1);
            Column.width('100%');
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new PageHeader(this, { title: this.pageTitle(), subtitle: this.pageSubtitle(), showBack: this.showBack }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordListPage.ets", line: 52, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            title: this.pageTitle(),
                            subtitle: this.pageSubtitle(),
                            showBack: this.showBack
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        title: this.pageTitle(), subtitle: this.pageSubtitle(), showBack: this.showBack
                    });
                }
            }, { name: "PageHeader" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Search.create({ value: this.searchValue, placeholder: 'Search in this collection' });
            Search.searchButton('Search');
            Search.height(48);
            Search.width('100%');
            Search.backgroundColor(AppTheme.SURFACE);
            Search.border({ width: 1, color: AppTheme.BORDER });
            Search.placeholderColor(AppTheme.SECONDARY_TEXT);
            Search.placeholderFont({ size: 13 });
            Search.textFont({ size: 14 });
            Search.borderRadius(15);
            Search.onChange((value: string) => {
                this.searchValue = value;
                this.applyFilters();
            });
        }, Search);
        Search.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.isLoading && this.loadError.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (!this.favoritesOnly) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.savedOnly ? 'Saved only · On' : 'Saved only');
                                    Text.fontSize(11);
                                    Text.fontWeight(FontWeight.Bold);
                                    Text.fontColor(this.savedOnly ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT);
                                    Text.textAlign(TextAlign.Center);
                                    Text.height(40);
                                    Text.width(104);
                                    Text.backgroundColor(this.savedOnly ? AppTheme.PRIMARY_LIGHT : AppTheme.SURFACE);
                                    Text.border({ width: 1, color: this.savedOnly ? AppTheme.SUCCESS : AppTheme.BORDER });
                                    Text.borderRadius(12);
                                    Text.onClick(() => {
                                        this.savedOnly = !this.savedOnly;
                                        this.applyFilters();
                                    });
                                }, Text);
                                Text.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Select.create([{ value: 'Default order' }, { value: 'Pinyin A–Z' }, { value: 'English A–Z' }]);
                        Select.selected(this.sortMode);
                        Select.value(this.sortLabel());
                        Select.height(40);
                        Select.layoutWeight(1);
                        Select.backgroundColor(AppTheme.SURFACE);
                        Select.borderRadius(12);
                        Select.font({ size: 12 });
                        Select.onSelect((index: number) => {
                            this.sortMode = index;
                            this.applyFilters();
                        });
                    }, Select);
                    Select.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.isLoading && this.loadError.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${this.words.length} ${this.words.length === 1 ? 'word' : 'words'}`);
                        Text.fontSize(12);
                        Text.fontColor(AppTheme.SECONDARY_TEXT);
                        Text.width('100%');
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { title: 'Loading words…', loading: true }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordListPage.ets", line: 111, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Loading words…',
                                        loading: true
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "StateView" });
                    }
                });
            }
            else if (this.loadError.length > 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { title: 'Unable to load words', message: this.loadError }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordListPage.ets", line: 113, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Unable to load words',
                                        message: this.loadError
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "StateView" });
                    }
                });
            }
            else if (this.words.length === 0) {
                this.ifElseBranchUpdateFunction(2, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { title: this.emptyTitle(), message: this.emptyMessage() }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordListPage.ets", line: 115, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: this.emptyTitle(),
                                        message: this.emptyMessage()
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "StateView" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create({ space: 10 });
                        List.layoutWeight(1);
                        List.scrollBar(BarState.Off);
                        List.padding({ bottom: 4 });
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            if (isInitialRender) {
                                                let componentCall = new WordRow(this, {
                                                    item: item,
                                                    saved: this.favoriteKeys.includes(item.key),
                                                    onSelect: (selected: HskWord) => {
                                                        router.pushUrl({
                                                            url: AppRoutes.WORD_DETAIL,
                                                            params: { level: selected.level, id: selected.id }
                                                        });
                                                    }
                                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordListPage.ets", line: 120, col: 17 });
                                                ViewPU.create(componentCall);
                                                let paramsLambda = () => {
                                                    return {
                                                        item: item,
                                                        saved: this.favoriteKeys.includes(item.key),
                                                        onSelect: (selected: HskWord) => {
                                                            router.pushUrl({
                                                                url: AppRoutes.WORD_DETAIL,
                                                                params: { level: selected.level, id: selected.id }
                                                            });
                                                        }
                                                    };
                                                };
                                                componentCall.paramsGenerator_ = paramsLambda;
                                            }
                                            else {
                                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                                    saved: this.favoriteKeys.includes(item.key)
                                                });
                                            }
                                        }, { name: "WordRow" });
                                    }
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.words, forEachItemGenFunction, (item: HskWord) => item.key, false, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new BottomNav(this, { active: this.favoritesOnly ? 'saved' : 'words' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordListPage.ets", line: 142, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            active: this.favoritesOnly ? 'saved' : 'words'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        active: this.favoritesOnly ? 'saved' : 'words'
                    });
                }
            }, { name: "BottomNav" });
        }
        Column.pop();
    }
    private pageTitle(): string {
        if (this.favoritesOnly) {
            return 'Saved words';
        }
        return this.category === 'All' ? 'All vocabulary' : this.category;
    }
    private pageSubtitle(): string {
        if (this.favoritesOnly) {
            return 'Your personal review collection';
        }
        if (this.level.length === 0) {
            return 'HSK1 + HSK2 · Chinese, English and Bangla';
        }
        return `${this.level} · Chinese, English and Bangla`;
    }
    private async loadData(): Promise<void> {
        this.isLoading = true;
        try {
            const context = getContext(this) as common.UIAbilityContext;
            await this.repository.load(context);
            this.learningStore.initialize(context);
            this.favoriteKeys = this.learningStore.getFavoriteKeys(context);
            this.dataReady = true;
            this.applyFilters();
            this.loadError = '';
        }
        catch (error) {
            this.loadError = 'Please go back and try again.';
        }
        finally {
            this.isLoading = false;
        }
    }
    private refreshFavorites(): void {
        const context = getContext(this) as common.UIAbilityContext;
        this.favoriteKeys = this.learningStore.getFavoriteKeys(context);
        this.applyFilters();
    }
    private applyFilters(): void {
        if (!this.dataReady) {
            return;
        }
        let filteredWords: HskWord[];
        if (this.favoritesOnly) {
            const query = WordRepository.normalize(this.searchValue);
            filteredWords = this.repository.getFavorites(this.favoriteKeys).filter((item: HskWord) => {
                if (query.length === 0) {
                    return true;
                }
                const searchable = `${item.word} ${item.pinyin} ${item.english} ${item.bangla}`;
                return WordRepository.normalize(searchable).includes(query);
            });
        }
        else {
            filteredWords = this.repository.filterWords(this.level, this.category, this.searchValue);
            if (this.savedOnly) {
                filteredWords = filteredWords.filter((item: HskWord) => this.favoriteKeys.includes(item.key));
            }
        }
        this.words = this.sortWords(filteredWords);
    }
    private sortWords(words: HskWord[]): HskWord[] {
        const sortedWords = words.slice();
        if (this.sortMode === 1) {
            sortedWords.sort((left: HskWord, right: HskWord) => WordRepository.normalize(left.pinyin).localeCompare(WordRepository.normalize(right.pinyin)));
        }
        else if (this.sortMode === 2) {
            sortedWords.sort((left: HskWord, right: HskWord) => left.english.toLowerCase().localeCompare(right.english.toLowerCase()));
        }
        return sortedWords;
    }
    private sortLabel(): string {
        if (this.sortMode === 1) {
            return 'Pinyin A–Z';
        }
        if (this.sortMode === 2) {
            return 'English A–Z';
        }
        return 'Default order';
    }
    private emptyTitle(): string {
        if ((this.favoritesOnly || this.savedOnly) && this.favoriteKeys.length === 0) {
            return 'No saved words yet';
        }
        if (this.savedOnly) {
            return 'No saved words here';
        }
        return 'No matching words';
    }
    private emptyMessage(): string {
        if ((this.favoritesOnly || this.savedOnly) && this.favoriteKeys.length === 0) {
            return 'Open any word and tap Save word to build your collection.';
        }
        if (this.savedOnly) {
            return 'Save words in this collection or turn off Saved only.';
        }
        return 'Try a different Chinese, pinyin, English, or Bangla search.';
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "WordListPage";
    }
}
registerNamedRoute(() => new WordListPage(undefined, {}), "", { bundleName: "com.example.hskbangla", moduleName: "entry", pagePath: "pages/WordListPage", pageFullPath: "entry/src/main/ets/pages/WordListPage", integratedHsp: "false", moduleType: "followWithHap" });
