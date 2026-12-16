if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FlashcardPage_Params {
    level?: string;
    deck?: HskWord[];
    currentIndex?: number;
    revealed?: boolean;
    currentFavorite?: boolean;
    currentLearned?: boolean;
    isLoading?: boolean;
    showBack?: boolean;
    repository?: WordRepository;
    learningStore?: LearningStore;
}
import type common from "@ohos:app.ability.common";
import router from "@ohos:router";
import type { PracticeParams } from '../common/constants/AppRoutes';
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
import { BottomNav } from "@normalized:N&&&entry/src/main/ets/view/common/BottomNav&";
import { PageHeader } from "@normalized:N&&&entry/src/main/ets/view/common/PageHeader&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/view/common/StateView&";
import type { HskWord } from '../viewmodel/HskWord';
import { LearningStore } from "@normalized:N&&&entry/src/main/ets/viewmodel/LearningStore&";
import { WordRepository } from "@normalized:N&&&entry/src/main/ets/viewmodel/WordRepository&";
interface FlashcardContentParams {
    word: HskWord;
}
class FlashcardPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__level = new ObservedPropertySimplePU('HSK1', this, "level");
        this.__deck = new ObservedPropertyObjectPU([], this, "deck");
        this.__currentIndex = new ObservedPropertySimplePU(0, this, "currentIndex");
        this.__revealed = new ObservedPropertySimplePU(false, this, "revealed");
        this.__currentFavorite = new ObservedPropertySimplePU(false, this, "currentFavorite");
        this.__currentLearned = new ObservedPropertySimplePU(false, this, "currentLearned");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.__showBack = new ObservedPropertySimplePU(true, this, "showBack");
        this.repository = WordRepository.getInstance();
        this.learningStore = LearningStore.getInstance();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FlashcardPage_Params) {
        if (params.level !== undefined) {
            this.level = params.level;
        }
        if (params.deck !== undefined) {
            this.deck = params.deck;
        }
        if (params.currentIndex !== undefined) {
            this.currentIndex = params.currentIndex;
        }
        if (params.revealed !== undefined) {
            this.revealed = params.revealed;
        }
        if (params.currentFavorite !== undefined) {
            this.currentFavorite = params.currentFavorite;
        }
        if (params.currentLearned !== undefined) {
            this.currentLearned = params.currentLearned;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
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
    }
    updateStateVars(params: FlashcardPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__level.purgeDependencyOnElmtId(rmElmtId);
        this.__deck.purgeDependencyOnElmtId(rmElmtId);
        this.__currentIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__revealed.purgeDependencyOnElmtId(rmElmtId);
        this.__currentFavorite.purgeDependencyOnElmtId(rmElmtId);
        this.__currentLearned.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__showBack.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__level.aboutToBeDeleted();
        this.__deck.aboutToBeDeleted();
        this.__currentIndex.aboutToBeDeleted();
        this.__revealed.aboutToBeDeleted();
        this.__currentFavorite.aboutToBeDeleted();
        this.__currentLearned.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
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
    private __deck: ObservedPropertyObjectPU<HskWord[]>;
    get deck() {
        return this.__deck.get();
    }
    set deck(newValue: HskWord[]) {
        this.__deck.set(newValue);
    }
    private __currentIndex: ObservedPropertySimplePU<number>;
    get currentIndex() {
        return this.__currentIndex.get();
    }
    set currentIndex(newValue: number) {
        this.__currentIndex.set(newValue);
    }
    private __revealed: ObservedPropertySimplePU<boolean>;
    get revealed() {
        return this.__revealed.get();
    }
    set revealed(newValue: boolean) {
        this.__revealed.set(newValue);
    }
    private __currentFavorite: ObservedPropertySimplePU<boolean>;
    get currentFavorite() {
        return this.__currentFavorite.get();
    }
    set currentFavorite(newValue: boolean) {
        this.__currentFavorite.set(newValue);
    }
    private __currentLearned: ObservedPropertySimplePU<boolean>;
    get currentLearned() {
        return this.__currentLearned.get();
    }
    set currentLearned(newValue: boolean) {
        this.__currentLearned.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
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
    aboutToAppear(): void {
        const params = router.getParams() as PracticeParams;
        if (params) {
            this.level = params.level ?? 'HSK1';
            this.showBack = !(params.tabRoot ?? false);
        }
        this.loadDeck();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor(AppTheme.BACKGROUND);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING, top: 8, bottom: 6 });
            Column.layoutWeight(1);
            Column.width('100%');
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new PageHeader(this, { title: 'Flashcards', subtitle: `${this.level} · Tap the card to reveal`, showBack: this.showBack }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FlashcardPage.ets", line: 42, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            title: 'Flashcards',
                            subtitle: `${this.level} · Tap the card to reveal`,
                            showBack: this.showBack
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        title: 'Flashcards', subtitle: `${this.level} · Tap the card to reveal`, showBack: this.showBack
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
                                let componentCall = new StateView(this, { title: 'Preparing your deck…', loading: true }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FlashcardPage.ets", line: 44, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Preparing your deck…',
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
            else if (this.deck.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { title: 'No words available', message: 'Choose another HSK level and try again.' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FlashcardPage.ets", line: 46, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'No words available',
                                        message: 'Choose another HSK level and try again.'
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
                        Row.create();
                        Row.justifyContent(FlexAlign.SpaceBetween);
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`Card ${this.currentIndex + 1} of ${this.deck.length}`);
                        Text.fontSize(12);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(AppTheme.SECONDARY_TEXT);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('Shuffle');
                        Text.fontSize(12);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(AppTheme.PRIMARY);
                        Text.onClick(() => {
                            this.shuffleDeck();
                        });
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(6);
                        Row.backgroundColor(AppTheme.MUTED);
                        Row.borderRadius(3);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width(`${((this.currentIndex + 1) / this.deck.length) * 100}%`);
                        Row.height(6);
                        Row.backgroundColor(AppTheme.PRIMARY);
                        Row.borderRadius(3);
                    }, Row);
                    Row.pop();
                    Row.pop();
                    this.flashcard.bind(this)(makeBuilderParameterProxy("flashcard", { word: () => this.deck[this.currentIndex] }));
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel(this.currentFavorite ? 'Saved' : 'Save');
                        Button.fontSize(14);
                        Button.fontWeight(FontWeight.Bold);
                        Button.fontColor(this.currentFavorite ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT);
                        Button.backgroundColor(this.currentFavorite ? AppTheme.PRIMARY_LIGHT : AppTheme.SURFACE);
                        Button.height(46);
                        Button.layoutWeight(1);
                        Button.borderRadius(14);
                        Button.onClick(() => {
                            this.toggleFavorite();
                        });
                    }, Button);
                    Button.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel(this.currentLearned ? 'Learned' : 'Mark learned');
                        Button.fontSize(14);
                        Button.fontWeight(FontWeight.Bold);
                        Button.fontColor(this.currentLearned ? Color.White : AppTheme.PRIMARY);
                        Button.backgroundColor(this.currentLearned ? AppTheme.SUCCESS : AppTheme.ACCENT);
                        Button.height(46);
                        Button.layoutWeight(1);
                        Button.borderRadius(14);
                        Button.onClick(() => {
                            this.toggleLearned();
                        });
                    }, Button);
                    Button.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 12 });
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('Previous');
                        Button.fontSize(14);
                        Button.fontWeight(FontWeight.Bold);
                        Button.fontColor(AppTheme.PRIMARY);
                        Button.backgroundColor(AppTheme.SURFACE);
                        Button.height(50);
                        Button.layoutWeight(1);
                        Button.borderRadius(15);
                        Button.enabled(this.currentIndex > 0);
                        Button.opacity(this.currentIndex > 0 ? 1 : 0.45);
                        Button.onClick(() => {
                            this.previousCard();
                        });
                    }, Button);
                    Button.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel(this.currentIndex === this.deck.length - 1 ? 'Start again' : 'Next word');
                        Button.fontSize(14);
                        Button.fontWeight(FontWeight.Bold);
                        Button.fontColor(Color.White);
                        Button.backgroundColor(AppTheme.PRIMARY);
                        Button.height(50);
                        Button.layoutWeight(1.5);
                        Button.borderRadius(15);
                        Button.onClick(() => {
                            this.nextCard();
                        });
                    }, Button);
                    Button.pop();
                    Row.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new BottomNav(this, { active: 'cards' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FlashcardPage.ets", line: 137, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            active: 'cards'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        active: 'cards'
                    });
                }
            }, { name: "BottomNav" });
        }
        Column.pop();
    }
    private flashcard(params: FlashcardContentParams, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.padding(22);
            Column.width('100%');
            Column.layoutWeight(1);
            Column.backgroundColor(AppTheme.SURFACE);
            Column.borderRadius(28);
            Column.shadow({ radius: 18, color: '#0A173F35', offsetY: 8 });
            Column.onClick(() => {
                this.revealed = !this.revealed;
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(params.word.category);
            Text.fontSize(11);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(AppTheme.SUCCESS);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(params.word.level);
            Text.fontSize(10);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.PRIMARY);
            Text.padding({ left: 9, right: 9, top: 5, bottom: 5 });
            Text.backgroundColor(AppTheme.PRIMARY_LIGHT);
            Text.borderRadius(8);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.justifyContent(FlexAlign.Center);
            Column.layoutWeight(1);
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(params.word.word);
            Text.fontSize(68);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
            Text.textAlign(TextAlign.Center);
            Text.maxLines(2);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.revealed) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(params.word.pinyin);
                        Text.fontSize(23);
                        Text.fontColor(AppTheme.SUCCESS);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(params.word.bangla);
                        Text.fontSize(24);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(AppTheme.TEXT);
                        Text.textAlign(TextAlign.Center);
                        Text.lineHeight(34);
                        Text.maxLines(3);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(params.word.english);
                        Text.fontSize(15);
                        Text.fontColor(AppTheme.SECONDARY_TEXT);
                        Text.textAlign(TextAlign.Center);
                        Text.lineHeight(22);
                        Text.maxLines(3);
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('Tap to reveal');
                        Text.fontSize(14);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(AppTheme.PRIMARY);
                        Text.padding({ left: 15, right: 15, top: 9, bottom: 9 });
                        Text.backgroundColor(AppTheme.PRIMARY_LIGHT);
                        Text.borderRadius(11);
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Column.pop();
    }
    private async loadDeck(): Promise<void> {
        this.isLoading = true;
        try {
            const context = getContext(this) as common.UIAbilityContext;
            await this.repository.load(context);
            this.learningStore.initialize(context);
            this.deck = this.repository.getWords(this.level).slice();
            this.currentIndex = 0;
            this.revealed = false;
            this.refreshCurrentState();
        }
        catch (error) {
            this.deck = [];
        }
        finally {
            this.isLoading = false;
        }
    }
    private nextCard(): void {
        this.currentIndex = this.currentIndex === this.deck.length - 1 ? 0 : this.currentIndex + 1;
        this.revealed = false;
        this.refreshCurrentState();
    }
    private previousCard(): void {
        if (this.currentIndex > 0) {
            this.currentIndex -= 1;
            this.revealed = false;
            this.refreshCurrentState();
        }
    }
    private shuffleDeck(): void {
        for (let index = this.deck.length - 1; index > 0; index--) {
            const randomIndex = Math.floor(Math.random() * (index + 1));
            const current = this.deck[index];
            this.deck[index] = this.deck[randomIndex];
            this.deck[randomIndex] = current;
        }
        this.deck = this.deck.slice();
        this.currentIndex = 0;
        this.revealed = false;
        this.refreshCurrentState();
    }
    private refreshCurrentState(): void {
        if (this.deck.length === 0 || this.currentIndex >= this.deck.length) {
            return;
        }
        const context = getContext(this) as common.UIAbilityContext;
        const key = this.deck[this.currentIndex].key;
        this.currentFavorite = this.learningStore.isFavorite(context, key);
        this.currentLearned = this.learningStore.isLearned(context, key);
    }
    private async toggleFavorite(): Promise<void> {
        const context = getContext(this) as common.UIAbilityContext;
        await this.learningStore.toggleFavorite(context, this.deck[this.currentIndex].key);
        this.refreshCurrentState();
    }
    private async toggleLearned(): Promise<void> {
        const context = getContext(this) as common.UIAbilityContext;
        await this.learningStore.toggleLearned(context, this.deck[this.currentIndex].key);
        this.refreshCurrentState();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "FlashcardPage";
    }
}
registerNamedRoute(() => new FlashcardPage(undefined, {}), "", { bundleName: "com.example.hskbangla", moduleName: "entry", pagePath: "pages/FlashcardPage", pageFullPath: "entry/src/main/ets/pages/FlashcardPage", integratedHsp: "false", moduleType: "followWithHap" });
