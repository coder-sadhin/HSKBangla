if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SwiperIndex_Params {
    selectedLevel?: string;
    searchValue?: string;
    categories?: CategorySummary[];
    dailyWord?: HskWord | null;
    favoriteCount?: number;
    levelLearnedCount?: number;
    recentWords?: HskWord[];
    isLoading?: boolean;
    loadError?: string;
    repository?: WordRepository;
    learningStore?: LearningStore;
}
import type common from "@ohos:app.ability.common";
import router from "@ohos:router";
import { AppRoutes } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
import { BottomNav } from "@normalized:N&&&entry/src/main/ets/view/common/BottomNav&";
import { CategoryGrid } from "@normalized:N&&&entry/src/main/ets/view/tabcontent/CategoryGrid&";
import { ComingSoon } from "@normalized:N&&&entry/src/main/ets/view/tabcontent/ComingSoon&";
import { LevelTabs } from "@normalized:N&&&entry/src/main/ets/view/common/LevelTabs&";
import { LearningProgress } from "@normalized:N&&&entry/src/main/ets/view/tabcontent/LearningProgress&";
import { RecentWords } from "@normalized:N&&&entry/src/main/ets/view/tabcontent/RecentWords&";
import { PracticeShortcuts } from "@normalized:N&&&entry/src/main/ets/view/tabcontent/PracticeShortcuts&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/view/common/StateView&";
import type { CategorySummary, HskWord } from '../viewmodel/HskWord';
import { LearningStore } from "@normalized:N&&&entry/src/main/ets/viewmodel/LearningStore&";
import { WordRepository } from "@normalized:N&&&entry/src/main/ets/viewmodel/WordRepository&";
class SwiperIndex extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__selectedLevel = new ObservedPropertySimplePU('HSK1', this, "selectedLevel");
        this.__searchValue = new ObservedPropertySimplePU('', this, "searchValue");
        this.__categories = new ObservedPropertyObjectPU([], this, "categories");
        this.__dailyWord = new ObservedPropertyObjectPU(null, this, "dailyWord");
        this.__favoriteCount = new ObservedPropertySimplePU(0, this, "favoriteCount");
        this.__levelLearnedCount = new ObservedPropertySimplePU(0, this, "levelLearnedCount");
        this.__recentWords = new ObservedPropertyObjectPU([], this, "recentWords");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.__loadError = new ObservedPropertySimplePU('', this, "loadError");
        this.repository = WordRepository.getInstance();
        this.learningStore = LearningStore.getInstance();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SwiperIndex_Params) {
        if (params.selectedLevel !== undefined) {
            this.selectedLevel = params.selectedLevel;
        }
        if (params.searchValue !== undefined) {
            this.searchValue = params.searchValue;
        }
        if (params.categories !== undefined) {
            this.categories = params.categories;
        }
        if (params.dailyWord !== undefined) {
            this.dailyWord = params.dailyWord;
        }
        if (params.favoriteCount !== undefined) {
            this.favoriteCount = params.favoriteCount;
        }
        if (params.levelLearnedCount !== undefined) {
            this.levelLearnedCount = params.levelLearnedCount;
        }
        if (params.recentWords !== undefined) {
            this.recentWords = params.recentWords;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.loadError !== undefined) {
            this.loadError = params.loadError;
        }
        if (params.repository !== undefined) {
            this.repository = params.repository;
        }
        if (params.learningStore !== undefined) {
            this.learningStore = params.learningStore;
        }
    }
    updateStateVars(params: SwiperIndex_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__selectedLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__searchValue.purgeDependencyOnElmtId(rmElmtId);
        this.__categories.purgeDependencyOnElmtId(rmElmtId);
        this.__dailyWord.purgeDependencyOnElmtId(rmElmtId);
        this.__favoriteCount.purgeDependencyOnElmtId(rmElmtId);
        this.__levelLearnedCount.purgeDependencyOnElmtId(rmElmtId);
        this.__recentWords.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__loadError.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__selectedLevel.aboutToBeDeleted();
        this.__searchValue.aboutToBeDeleted();
        this.__categories.aboutToBeDeleted();
        this.__dailyWord.aboutToBeDeleted();
        this.__favoriteCount.aboutToBeDeleted();
        this.__levelLearnedCount.aboutToBeDeleted();
        this.__recentWords.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        this.__loadError.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __selectedLevel: ObservedPropertySimplePU<string>;
    get selectedLevel() {
        return this.__selectedLevel.get();
    }
    set selectedLevel(newValue: string) {
        this.__selectedLevel.set(newValue);
    }
    private __searchValue: ObservedPropertySimplePU<string>;
    get searchValue() {
        return this.__searchValue.get();
    }
    set searchValue(newValue: string) {
        this.__searchValue.set(newValue);
    }
    private __categories: ObservedPropertyObjectPU<CategorySummary[]>;
    get categories() {
        return this.__categories.get();
    }
    set categories(newValue: CategorySummary[]) {
        this.__categories.set(newValue);
    }
    private __dailyWord: ObservedPropertyObjectPU<HskWord | null>;
    get dailyWord() {
        return this.__dailyWord.get();
    }
    set dailyWord(newValue: HskWord | null) {
        this.__dailyWord.set(newValue);
    }
    private __favoriteCount: ObservedPropertySimplePU<number>;
    get favoriteCount() {
        return this.__favoriteCount.get();
    }
    set favoriteCount(newValue: number) {
        this.__favoriteCount.set(newValue);
    }
    private __levelLearnedCount: ObservedPropertySimplePU<number>;
    get levelLearnedCount() {
        return this.__levelLearnedCount.get();
    }
    set levelLearnedCount(newValue: number) {
        this.__levelLearnedCount.set(newValue);
    }
    private __recentWords: ObservedPropertyObjectPU<HskWord[]>;
    get recentWords() {
        return this.__recentWords.get();
    }
    set recentWords(newValue: HskWord[]) {
        this.__recentWords.set(newValue);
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
    private repository: WordRepository;
    private learningStore: LearningStore;
    aboutToAppear(): void {
        this.loadData();
    }
    onPageShow(): void {
        if (!this.isLoading) {
            this.refreshLearningStats();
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
            If.create();
            if (this.isLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { title: 'Preparing your vocabulary', message: 'Loading HSK1 and HSK2…', loading: true }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 45, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Preparing your vocabulary',
                                        message: 'Loading HSK1 and HSK2…',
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
                                let componentCall = new StateView(this, { title: 'Unable to load vocabulary', message: this.loadError }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 47, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Unable to load vocabulary',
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
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.layoutWeight(1);
                        Scroll.scrollBar(BarState.Off);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 22 });
                        Column.padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING });
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.margin({ top: 14 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 5 });
                        Column.alignItems(HorizontalAlign.Start);
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('HSK BANGLA');
                        Text.fontSize(12);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(AppTheme.SUCCESS);
                        Text.letterSpacing(2);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('Learn Chinese,\none word at a time.');
                        Text.fontSize(29);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(AppTheme.TEXT);
                        Text.lineHeight(37);
                    }, Text);
                    Text.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 2 });
                        Column.justifyContent(FlexAlign.Center);
                        Column.width(66);
                        Column.height(66);
                        Column.backgroundColor(AppTheme.ACCENT);
                        Column.borderRadius(22);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${this.repository.getWords().length}`);
                        Text.fontSize(23);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(AppTheme.PRIMARY);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('words');
                        Text.fontSize(11);
                        Text.fontColor(AppTheme.SECONDARY_TEXT);
                    }, Text);
                    Text.pop();
                    Column.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Search.create({ value: this.searchValue, placeholder: 'Search Chinese, pinyin, English or Bangla' });
                        Search.searchButton('Search');
                        Search.height(50);
                        Search.width('100%');
                        Search.backgroundColor(AppTheme.SURFACE);
                        Search.border({ width: 1, color: AppTheme.BORDER });
                        Search.placeholderColor(AppTheme.SECONDARY_TEXT);
                        Search.placeholderFont({ size: 13 });
                        Search.textFont({ size: 14 });
                        Search.borderRadius(16);
                        Search.onChange((value: string) => {
                            this.searchValue = value;
                        });
                        Search.onSubmit((value: string) => {
                            if (value.trim().length > 0) {
                                router.pushUrl({
                                    url: AppRoutes.WORD_LIST,
                                    params: { level: this.selectedLevel, query: value.trim() }
                                });
                            }
                        });
                    }, Search);
                    Search.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.dailyWord !== null) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create({ space: 12 });
                                    Column.alignItems(HorizontalAlign.Start);
                                    Column.padding(20);
                                    Column.width('100%');
                                    Column.backgroundColor(AppTheme.PRIMARY);
                                    Column.borderRadius(24);
                                    Column.shadow({ radius: 24, color: '#1A173F35', offsetY: 10 });
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.justifyContent(FlexAlign.SpaceBetween);
                                    Row.width('100%');
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('WORD OF THE DAY');
                                    Text.fontSize(10);
                                    Text.fontWeight(FontWeight.Bold);
                                    Text.fontColor(AppTheme.PRIMARY);
                                    Text.letterSpacing(1.4);
                                    Text.padding({ left: 10, right: 10, top: 6, bottom: 6 });
                                    Text.backgroundColor(AppTheme.ACCENT);
                                    Text.borderRadius(8);
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.dailyWord.level);
                                    Text.fontSize(11);
                                    Text.fontColor('#D8E5DF');
                                }, Text);
                                Text.pop();
                                Row.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create({ space: 3 });
                                    Column.alignItems(HorizontalAlign.Start);
                                    Column.width('100%');
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.dailyWord.word);
                                    Text.fontSize(48);
                                    Text.fontWeight(FontWeight.Bold);
                                    Text.fontColor(Color.White);
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.dailyWord.pinyin);
                                    Text.fontSize(17);
                                    Text.fontColor('#D8E5DF');
                                }, Text);
                                Text.pop();
                                Column.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.dailyWord.bangla);
                                    Text.fontSize(17);
                                    Text.fontWeight(FontWeight.Medium);
                                    Text.fontColor(Color.White);
                                    Text.maxLines(2);
                                    Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    Text.width('100%');
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.dailyWord.english);
                                    Text.fontSize(13);
                                    Text.fontColor('#D8E5DF');
                                    Text.maxLines(2);
                                    Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    Text.width('100%');
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('View word  →');
                                    Text.fontSize(13);
                                    Text.fontWeight(FontWeight.Bold);
                                    Text.fontColor(AppTheme.PRIMARY);
                                    Text.padding({ left: 14, right: 14, top: 9, bottom: 9 });
                                    Text.backgroundColor(AppTheme.ACCENT);
                                    Text.borderRadius(11);
                                    Text.onClick(() => {
                                        if (this.dailyWord !== null) {
                                            router.pushUrl({
                                                url: AppRoutes.WORD_DETAIL,
                                                params: { level: this.dailyWord.level, id: this.dailyWord.id }
                                            });
                                        }
                                    });
                                }, Text);
                                Text.pop();
                                Column.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new LevelTabs(this, { selectedLevel: this.__selectedLevel, onChanged: (level: string) => {
                                        this.selectedLevel = level;
                                        this.categories = this.repository.getCategories(level);
                                        this.refreshLearningStats();
                                    } }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 175, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        __selectedLevel__Link__Internal: this.__selectedLevel,
                                        selectedLevel: this.selectedLevel,
                                        onChanged: (level: string) => {
                                            this.selectedLevel = level;
                                            this.categories = this.repository.getCategories(level);
                                            this.refreshLearningStats();
                                        }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "LevelTabs" });
                    }
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new LearningProgress(this, {
                                    selectedLevel: this.selectedLevel,
                                    learnedCount: this.levelLearnedCount,
                                    totalCount: this.repository.getWords(this.selectedLevel).length
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 181, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        selectedLevel: this.selectedLevel,
                                        learnedCount: this.levelLearnedCount,
                                        totalCount: this.repository.getWords(this.selectedLevel).length
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    selectedLevel: this.selectedLevel,
                                    learnedCount: this.levelLearnedCount,
                                    totalCount: this.repository.getWords(this.selectedLevel).length
                                });
                            }
                        }, { name: "LearningProgress" });
                    }
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new PracticeShortcuts(this, { selectedLevel: this.selectedLevel, favoriteCount: this.favoriteCount }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 187, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        selectedLevel: this.selectedLevel,
                                        favoriteCount: this.favoriteCount
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    selectedLevel: this.selectedLevel, favoriteCount: this.favoriteCount
                                });
                            }
                        }, { name: "PracticeShortcuts" });
                    }
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.recentWords.length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        if (isInitialRender) {
                                            let componentCall = new RecentWords(this, { recentWords: this.recentWords }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 190, col: 15 });
                                            ViewPU.create(componentCall);
                                            let paramsLambda = () => {
                                                return {
                                                    recentWords: this.recentWords
                                                };
                                            };
                                            componentCall.paramsGenerator_ = paramsLambda;
                                        }
                                        else {
                                            this.updateStateVarsOfChildByElmtId(elmtId, {
                                                recentWords: this.recentWords
                                            });
                                        }
                                    }, { name: "RecentWords" });
                                }
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 4 });
                        Column.alignItems(HorizontalAlign.Start);
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('Explore by category');
                        Text.fontSize(20);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(AppTheme.TEXT);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${this.repository.getWords(this.selectedLevel).length} words in this level`);
                        Text.fontSize(11);
                        Text.fontColor(AppTheme.SECONDARY_TEXT);
                    }, Text);
                    Text.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('All words');
                        Text.fontSize(12);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(AppTheme.PRIMARY);
                        Text.onClick(() => {
                            router.pushUrl({
                                url: AppRoutes.WORD_LIST,
                                params: { level: this.selectedLevel, category: 'All' }
                            });
                        });
                    }, Text);
                    Text.pop();
                    Row.pop();
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new CategoryGrid(this, { categories: this.categories, selectedLevel: this.selectedLevel }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 219, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        categories: this.categories,
                                        selectedLevel: this.selectedLevel
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    categories: this.categories, selectedLevel: this.selectedLevel
                                });
                            }
                        }, { name: "CategoryGrid" });
                    }
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new ComingSoon(this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 220, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {};
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "ComingSoon" });
                    }
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('Made for Chinese · English · Bangla learners');
                        Text.fontSize(11);
                        Text.fontColor(AppTheme.SECONDARY_TEXT);
                        Text.textAlign(TextAlign.Center);
                        Text.width('100%');
                        Text.margin({ top: 4, bottom: 24 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                    Scroll.pop();
                });
            }
        }, If);
        If.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new BottomNav(this, { active: 'home' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SwiperIndex.ets", line: 236, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            active: 'home'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        active: 'home'
                    });
                }
            }, { name: "BottomNav" });
        }
        Column.pop();
    }
    private async loadData(): Promise<void> {
        this.isLoading = true;
        try {
            const context = getContext(this) as common.UIAbilityContext;
            await this.repository.load(context);
            this.learningStore.initialize(context);
            this.categories = this.repository.getCategories(this.selectedLevel);
            this.dailyWord = this.repository.getDailyWord() ?? null;
            this.refreshLearningStats();
            this.loadError = '';
        }
        catch (error) {
            this.loadError = 'Please restart the app and try again.';
        }
        finally {
            this.isLoading = false;
        }
    }
    private refreshLearningStats(): void {
        const context = getContext(this) as common.UIAbilityContext;
        this.favoriteCount = this.learningStore.getFavoriteKeys(context).length;
        const learnedKeys = this.learningStore.getLearnedKeys(context);
        this.levelLearnedCount = this.repository.getWords(this.selectedLevel)
            .filter((item: HskWord) => learnedKeys.includes(item.key)).length;
        this.recentWords = this.repository.getRecentWords(this.learningStore.getRecentKeys(context));
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "SwiperIndex";
    }
}
registerNamedRoute(() => new SwiperIndex(undefined, {}), "", { bundleName: "com.example.hskbangla", moduleName: "entry", pagePath: "pages/SwiperIndex", pageFullPath: "entry/src/main/ets/pages/SwiperIndex", integratedHsp: "false", moduleType: "followWithHap" });
