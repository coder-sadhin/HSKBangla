if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface WordDetailPage_Params {
    word?: HskWord | null;
    relatedWords?: HskWord[];
    isFavorite?: boolean;
    isLearned?: boolean;
    isLoading?: boolean;
    repository?: WordRepository;
    learningStore?: LearningStore;
    level?: string;
    wordId?: number;
}
import type common from "@ohos:app.ability.common";
import router from "@ohos:router";
import { AppRoutes } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import type { WordDetailParams } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
import { PageHeader } from "@normalized:N&&&entry/src/main/ets/view/common/PageHeader&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/view/common/StateView&";
import { WordRow } from "@normalized:N&&&entry/src/main/ets/view/common/WordRow&";
import type { HskWord } from '../viewmodel/HskWord';
import { LearningStore } from "@normalized:N&&&entry/src/main/ets/viewmodel/LearningStore&";
import { WordRepository } from "@normalized:N&&&entry/src/main/ets/viewmodel/WordRepository&";
class WordDetailPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__word = new ObservedPropertyObjectPU(null, this, "word");
        this.__relatedWords = new ObservedPropertyObjectPU([], this, "relatedWords");
        this.__isFavorite = new ObservedPropertySimplePU(false, this, "isFavorite");
        this.__isLearned = new ObservedPropertySimplePU(false, this, "isLearned");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.repository = WordRepository.getInstance();
        this.learningStore = LearningStore.getInstance();
        this.level = 'HSK1';
        this.wordId = 0;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: WordDetailPage_Params) {
        if (params.word !== undefined) {
            this.word = params.word;
        }
        if (params.relatedWords !== undefined) {
            this.relatedWords = params.relatedWords;
        }
        if (params.isFavorite !== undefined) {
            this.isFavorite = params.isFavorite;
        }
        if (params.isLearned !== undefined) {
            this.isLearned = params.isLearned;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.repository !== undefined) {
            this.repository = params.repository;
        }
        if (params.learningStore !== undefined) {
            this.learningStore = params.learningStore;
        }
        if (params.level !== undefined) {
            this.level = params.level;
        }
        if (params.wordId !== undefined) {
            this.wordId = params.wordId;
        }
    }
    updateStateVars(params: WordDetailPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__word.purgeDependencyOnElmtId(rmElmtId);
        this.__relatedWords.purgeDependencyOnElmtId(rmElmtId);
        this.__isFavorite.purgeDependencyOnElmtId(rmElmtId);
        this.__isLearned.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__word.aboutToBeDeleted();
        this.__relatedWords.aboutToBeDeleted();
        this.__isFavorite.aboutToBeDeleted();
        this.__isLearned.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __word: ObservedPropertyObjectPU<HskWord | null>;
    get word() {
        return this.__word.get();
    }
    set word(newValue: HskWord | null) {
        this.__word.set(newValue);
    }
    private __relatedWords: ObservedPropertyObjectPU<HskWord[]>;
    get relatedWords() {
        return this.__relatedWords.get();
    }
    set relatedWords(newValue: HskWord[]) {
        this.__relatedWords.set(newValue);
    }
    private __isFavorite: ObservedPropertySimplePU<boolean>;
    get isFavorite() {
        return this.__isFavorite.get();
    }
    set isFavorite(newValue: boolean) {
        this.__isFavorite.set(newValue);
    }
    private __isLearned: ObservedPropertySimplePU<boolean>;
    get isLearned() {
        return this.__isLearned.get();
    }
    set isLearned(newValue: boolean) {
        this.__isLearned.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private repository: WordRepository;
    private learningStore: LearningStore;
    private level: string;
    private wordId: number;
    aboutToAppear(): void {
        const params = router.getParams() as WordDetailParams;
        if (params) {
            this.level = params.level ?? 'HSK1';
            this.wordId = params.id ?? 0;
        }
        this.loadWord();
    }
    onPageShow(): void {
        this.refreshLearningState();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING, top: 8 });
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor(AppTheme.BACKGROUND);
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new PageHeader(this, { title: 'Word details', subtitle: this.word === null ? '' : `${this.word.level} vocabulary` }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordDetailPage.ets", line: 40, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            title: 'Word details',
                            subtitle: this.word === null ? '' : `${this.word.level} vocabulary`
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        title: 'Word details', subtitle: this.word === null ? '' : `${this.word.level} vocabulary`
                    });
                }
            }, { name: "PageHeader" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { title: 'Opening word…', loading: true }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordDetailPage.ets", line: 42, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Opening word…',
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
            else if (this.word === null) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { title: 'Word not found', message: 'Return to the vocabulary list and select another word.' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordDetailPage.ets", line: 44, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Word not found',
                                        message: 'Return to the vocabulary list and select another word.'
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
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.layoutWeight(1);
                        Scroll.scrollBar(BarState.Off);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 18 });
                        Column.padding({ bottom: 24 });
                    }, Column);
                    this.wordContent.bind(this)(ObservedObject.GetRawObject(this.word));
                    Column.pop();
                    Scroll.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    private wordContent(word: HskWord, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 16 });
            Column.justifyContent(FlexAlign.Center);
            Column.padding(22);
            Column.width('100%');
            Column.height(330);
            Column.backgroundColor(AppTheme.PRIMARY);
            Column.borderRadius(26);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.justifyContent(FlexAlign.SpaceBetween);
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(word.level);
            Text.fontSize(11);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.PRIMARY);
            Text.padding({ left: 10, right: 10, top: 6, bottom: 6 });
            Text.backgroundColor(AppTheme.ACCENT);
            Text.borderRadius(8);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isLearned) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('Learned');
                        Text.fontSize(11);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(AppTheme.ACCENT);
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
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(word.word);
            Text.fontSize(72);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(Color.White);
            Text.maxLines(2);
            Text.textAlign(TextAlign.Center);
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(word.pinyin);
            Text.fontSize(23);
            Text.fontColor('#D8E5DF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(word.category);
            Text.fontSize(12);
            Text.fontColor('#D8E5DF');
            Text.textAlign(TextAlign.Center);
            Text.maxLines(2);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.alignItems(HorizontalAlign.Start);
            Column.padding(20);
            Column.width('100%');
            Column.backgroundColor(AppTheme.SURFACE);
            Column.borderRadius(20);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('BANGLA MEANING');
            Text.fontSize(10);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.SUCCESS);
            Text.letterSpacing(1.4);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(word.bangla);
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
            Text.lineHeight(34);
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(word.english);
            Text.fontSize(16);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
            Text.lineHeight(24);
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.isFavorite ? 'Saved' : 'Save word');
            Button.fontSize(14);
            Button.fontWeight(FontWeight.Bold);
            Button.fontColor(this.isFavorite ? AppTheme.PRIMARY : Color.White);
            Button.backgroundColor(this.isFavorite ? AppTheme.PRIMARY_LIGHT : AppTheme.PRIMARY);
            Button.borderRadius(14);
            Button.height(48);
            Button.layoutWeight(1);
            Button.onClick(() => {
                this.toggleFavorite();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.isLearned ? 'Learned' : 'Mark learned');
            Button.fontSize(14);
            Button.fontWeight(FontWeight.Bold);
            Button.fontColor(this.isLearned ? Color.White : AppTheme.PRIMARY);
            Button.backgroundColor(this.isLearned ? AppTheme.SUCCESS : AppTheme.ACCENT);
            Button.borderRadius(14);
            Button.height(48);
            Button.layoutWeight(1);
            Button.onClick(() => {
                this.toggleLearned();
            });
        }, Button);
        Button.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('Practice this level');
            Button.fontSize(14);
            Button.fontWeight(FontWeight.Bold);
            Button.fontColor(AppTheme.PRIMARY);
            Button.backgroundColor(Color.Transparent);
            Button.border({ width: 1, color: AppTheme.PRIMARY });
            Button.borderRadius(14);
            Button.height(48);
            Button.width('100%');
            Button.onClick(() => {
                router.pushUrl({ url: AppRoutes.FLASHCARDS, params: { level: word.level } });
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.relatedWords.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 12 });
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('More in this category');
                        Text.fontSize(19);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(AppTheme.TEXT);
                        Text.width('100%');
                        Text.margin({ top: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new WordRow(this, {
                                            item: item,
                                            saved: this.learningStore.isFavorite(getContext(this) as common.UIAbilityContext, item.key),
                                            onSelect: (selected: HskWord) => {
                                                router.pushUrl({
                                                    url: AppRoutes.WORD_DETAIL,
                                                    params: { level: selected.level, id: selected.id }
                                                });
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/WordDetailPage.ets", line: 178, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                item: item,
                                                saved: this.learningStore.isFavorite(getContext(this) as common.UIAbilityContext, item.key),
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
                                            saved: this.learningStore.isFavorite(getContext(this) as common.UIAbilityContext, item.key)
                                        });
                                    }
                                }, { name: "WordRow" });
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.relatedWords, forEachItemGenFunction, (item: HskWord) => item.key, false, false);
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
    }
    private async loadWord(): Promise<void> {
        this.isLoading = true;
        try {
            const context = getContext(this) as common.UIAbilityContext;
            await this.repository.load(context);
            this.learningStore.initialize(context);
            const currentWord = this.repository.getWord(this.level, this.wordId) ?? null;
            this.word = currentWord;
            if (currentWord !== null) {
                this.relatedWords = this.repository.filterWords(currentWord.level, currentWord.category, '')
                    .filter((item: HskWord) => item.key !== currentWord.key)
                    .slice(0, 4);
                await this.learningStore.addRecent(context, currentWord.key);
            }
            this.refreshLearningState();
        }
        catch (error) {
            this.word = null;
        }
        finally {
            this.isLoading = false;
        }
    }
    private refreshLearningState(): void {
        if (this.word === null) {
            return;
        }
        const context = getContext(this) as common.UIAbilityContext;
        this.isFavorite = this.learningStore.isFavorite(context, this.word.key);
        this.isLearned = this.learningStore.isLearned(context, this.word.key);
    }
    private async toggleFavorite(): Promise<void> {
        if (this.word === null) {
            return;
        }
        const context = getContext(this) as common.UIAbilityContext;
        await this.learningStore.toggleFavorite(context, this.word.key);
        this.refreshLearningState();
    }
    private async toggleLearned(): Promise<void> {
        if (this.word === null) {
            return;
        }
        const context = getContext(this) as common.UIAbilityContext;
        await this.learningStore.toggleLearned(context, this.word.key);
        this.refreshLearningState();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "WordDetailPage";
    }
}
registerNamedRoute(() => new WordDetailPage(undefined, {}), "", { bundleName: "com.example.hskbangla", moduleName: "entry", pagePath: "pages/WordDetailPage", pageFullPath: "entry/src/main/ets/pages/WordDetailPage", integratedHsp: "false", moduleType: "followWithHap" });
