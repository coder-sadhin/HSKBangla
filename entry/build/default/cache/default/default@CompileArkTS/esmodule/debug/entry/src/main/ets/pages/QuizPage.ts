if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface QuizPage_Params {
    level?: string;
    questions?: QuizQuestion[];
    currentIndex?: number;
    selectedAnswer?: number;
    score?: number;
    isFinished?: boolean;
    isLoading?: boolean;
    showBack?: boolean;
    words?: HskWord[];
    answerLabels?: string[];
    repository?: WordRepository;
}
import type common from "@ohos:app.ability.common";
import router from "@ohos:router";
import { AppRoutes } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import type { PracticeParams } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
import { BottomNav } from "@normalized:N&&&entry/src/main/ets/view/common/BottomNav&";
import { PageHeader } from "@normalized:N&&&entry/src/main/ets/view/common/PageHeader&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/view/common/StateView&";
import type { HskWord, QuizQuestion } from '../viewmodel/HskWord';
import { QuizGenerator } from "@normalized:N&&&entry/src/main/ets/viewmodel/QuizGenerator&";
import { WordRepository } from "@normalized:N&&&entry/src/main/ets/viewmodel/WordRepository&";
interface QuizContentParams {
    question: QuizQuestion;
}
class QuizPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__level = new ObservedPropertySimplePU('HSK1', this, "level");
        this.__questions = new ObservedPropertyObjectPU([], this, "questions");
        this.__currentIndex = new ObservedPropertySimplePU(0, this, "currentIndex");
        this.__selectedAnswer = new ObservedPropertySimplePU(-1, this, "selectedAnswer");
        this.__score = new ObservedPropertySimplePU(0, this, "score");
        this.__isFinished = new ObservedPropertySimplePU(false, this, "isFinished");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.__showBack = new ObservedPropertySimplePU(true, this, "showBack");
        this.words = [];
        this.answerLabels = ['A', 'B', 'C', 'D'];
        this.repository = WordRepository.getInstance();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: QuizPage_Params) {
        if (params.level !== undefined) {
            this.level = params.level;
        }
        if (params.questions !== undefined) {
            this.questions = params.questions;
        }
        if (params.currentIndex !== undefined) {
            this.currentIndex = params.currentIndex;
        }
        if (params.selectedAnswer !== undefined) {
            this.selectedAnswer = params.selectedAnswer;
        }
        if (params.score !== undefined) {
            this.score = params.score;
        }
        if (params.isFinished !== undefined) {
            this.isFinished = params.isFinished;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.showBack !== undefined) {
            this.showBack = params.showBack;
        }
        if (params.words !== undefined) {
            this.words = params.words;
        }
        if (params.answerLabels !== undefined) {
            this.answerLabels = params.answerLabels;
        }
        if (params.repository !== undefined) {
            this.repository = params.repository;
        }
    }
    updateStateVars(params: QuizPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__level.purgeDependencyOnElmtId(rmElmtId);
        this.__questions.purgeDependencyOnElmtId(rmElmtId);
        this.__currentIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedAnswer.purgeDependencyOnElmtId(rmElmtId);
        this.__score.purgeDependencyOnElmtId(rmElmtId);
        this.__isFinished.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__showBack.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__level.aboutToBeDeleted();
        this.__questions.aboutToBeDeleted();
        this.__currentIndex.aboutToBeDeleted();
        this.__selectedAnswer.aboutToBeDeleted();
        this.__score.aboutToBeDeleted();
        this.__isFinished.aboutToBeDeleted();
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
    private __questions: ObservedPropertyObjectPU<QuizQuestion[]>;
    get questions() {
        return this.__questions.get();
    }
    set questions(newValue: QuizQuestion[]) {
        this.__questions.set(newValue);
    }
    private __currentIndex: ObservedPropertySimplePU<number>;
    get currentIndex() {
        return this.__currentIndex.get();
    }
    set currentIndex(newValue: number) {
        this.__currentIndex.set(newValue);
    }
    private __selectedAnswer: ObservedPropertySimplePU<number>;
    get selectedAnswer() {
        return this.__selectedAnswer.get();
    }
    set selectedAnswer(newValue: number) {
        this.__selectedAnswer.set(newValue);
    }
    private __score: ObservedPropertySimplePU<number>;
    get score() {
        return this.__score.get();
    }
    set score(newValue: number) {
        this.__score.set(newValue);
    }
    private __isFinished: ObservedPropertySimplePU<boolean>;
    get isFinished() {
        return this.__isFinished.get();
    }
    set isFinished(newValue: boolean) {
        this.__isFinished.set(newValue);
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
    private words: HskWord[];
    private answerLabels: string[];
    private repository: WordRepository;
    aboutToAppear(): void {
        const params = router.getParams() as PracticeParams;
        if (params) {
            this.level = params.level ?? 'HSK1';
            this.showBack = !(params.tabRoot ?? false);
        }
        this.loadQuiz();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor(AppTheme.BACKGROUND);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 16 });
            Column.padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING, top: 8, bottom: 8 });
            Column.layoutWeight(1);
            Column.width('100%');
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new PageHeader(this, { title: 'Quick quiz', subtitle: `${this.level} · Choose the English meaning`, showBack: this.showBack }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/QuizPage.ets", line: 43, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            title: 'Quick quiz',
                            subtitle: `${this.level} · Choose the English meaning`,
                            showBack: this.showBack
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        title: 'Quick quiz', subtitle: `${this.level} · Choose the English meaning`, showBack: this.showBack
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
                                let componentCall = new StateView(this, { title: 'Creating your quiz…', loading: true }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/QuizPage.ets", line: 45, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Creating your quiz…',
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
            else if (this.questions.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { title: 'Not enough words', message: 'At least four words are needed to create a quiz.' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/QuizPage.ets", line: 47, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: 'Not enough words',
                                        message: 'At least four words are needed to create a quiz.'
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
            else if (this.isFinished) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.resultContent.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.layoutWeight(1);
                        Scroll.scrollBar(BarState.Off);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 16 });
                        Column.width('100%');
                        Column.padding({ bottom: 8 });
                    }, Column);
                    this.questionContent.bind(this)(makeBuilderParameterProxy("questionContent", { question: () => this.questions[this.currentIndex] }));
                    Column.pop();
                    Scroll.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new BottomNav(this, { active: 'quiz' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/QuizPage.ets", line: 66, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            active: 'quiz'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        active: 'quiz'
                    });
                }
            }, { name: "BottomNav" });
        }
        Column.pop();
    }
    private questionContent(params: QuizContentParams, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.justifyContent(FlexAlign.SpaceBetween);
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`Question ${this.currentIndex + 1} of ${this.questions.length}`);
            Text.fontSize(12);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.score} correct`);
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.SUCCESS);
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
            Row.width(`${((this.currentIndex + 1) / this.questions.length) * 100}%`);
            Row.height(6);
            Row.backgroundColor(AppTheme.PRIMARY);
            Row.borderRadius(3);
        }, Row);
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.justifyContent(FlexAlign.Center);
            Column.padding(20);
            Column.width('100%');
            Column.height(235);
            Column.backgroundColor(AppTheme.SURFACE);
            Column.borderRadius(24);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(params.question.word.level);
            Text.fontSize(10);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.PRIMARY);
            Text.padding({ left: 10, right: 10, top: 6, bottom: 6 });
            Text.backgroundColor(AppTheme.ACCENT);
            Text.borderRadius(8);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(params.question.word.word);
            Text.fontSize(58);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
            Text.textAlign(TextAlign.Center);
            Text.maxLines(2);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(params.question.word.pinyin);
            Text.fontSize(19);
            Text.fontColor(AppTheme.SUCCESS);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('What does this word mean?');
            Text.fontSize(13);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 10 });
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const option = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 12 });
                    Row.padding(14);
                    Row.width('100%');
                    Row.constraintSize({ minHeight: 64 });
                    Row.backgroundColor(this.optionBackground(params.question, index));
                    Row.border({ width: 1, color: this.optionBorder(params.question, index) });
                    Row.borderRadius(16);
                    Row.enabled(this.selectedAnswer < 0);
                    Row.onClick(() => {
                        this.selectAnswer(index);
                    });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.answerLabels[index]);
                    Text.fontSize(13);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor(this.optionLabelColor(params.question, index));
                    Text.textAlign(TextAlign.Center);
                    Text.width(32);
                    Text.height(32);
                    Text.backgroundColor(this.optionLabelBackground(params.question, index));
                    Text.borderRadius(10);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(option);
                    Text.fontSize(14);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor(AppTheme.TEXT);
                    Text.lineHeight(20);
                    Text.maxLines(3);
                    Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                    Text.layoutWeight(1);
                }, Text);
                Text.pop();
                Row.pop();
            };
            this.forEachUpdateFunction(elmtId, params.question.options, forEachItemGenFunction, (option: string, index: number) => `${this.currentIndex}-${index}-${option}`, true, true);
        }, ForEach);
        ForEach.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.selectedAnswer >= 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.padding(16);
                        Column.width('100%');
                        Column.backgroundColor(AppTheme.SURFACE);
                        Column.borderRadius(18);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.selectedAnswer === params.question.correctIndex ? 'Correct answer' : 'Keep practicing');
                        Text.fontSize(15);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(this.selectedAnswer === params.question.correctIndex ? AppTheme.SUCCESS : AppTheme.ERROR);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${params.question.word.word} · ${params.question.word.bangla}`);
                        Text.fontSize(14);
                        Text.fontColor(AppTheme.TEXT);
                        Text.textAlign(TextAlign.Center);
                        Text.maxLines(2);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel(this.currentIndex === this.questions.length - 1 ? 'See results' : 'Next question');
                        Button.fontSize(14);
                        Button.fontWeight(FontWeight.Bold);
                        Button.fontColor(Color.White);
                        Button.backgroundColor(AppTheme.PRIMARY);
                        Button.height(48);
                        Button.width('100%');
                        Button.borderRadius(14);
                        Button.onClick(() => {
                            this.nextQuestion();
                        });
                    }, Button);
                    Button.pop();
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
    private resultContent(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 18 });
            Column.justifyContent(FlexAlign.Center);
            Column.padding(26);
            Column.width('100%');
            Column.layoutWeight(1);
            Column.backgroundColor(AppTheme.SURFACE);
            Column.borderRadius(26);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('QUIZ COMPLETE');
            Text.fontSize(11);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.SUCCESS);
            Text.letterSpacing(1.6);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.score}/${this.questions.length}`);
            Text.fontSize(64);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.PRIMARY);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.resultMessage());
            Text.fontSize(23);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`You answered ${Math.round((this.score / this.questions.length) * 100)}% correctly.`);
            Text.fontSize(14);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('Practice again');
            Button.fontSize(15);
            Button.fontWeight(FontWeight.Bold);
            Button.fontColor(Color.White);
            Button.backgroundColor(AppTheme.PRIMARY);
            Button.height(50);
            Button.width('100%');
            Button.borderRadius(15);
            Button.onClick(() => {
                this.startQuiz();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('Back to learning');
            Button.fontSize(14);
            Button.fontWeight(FontWeight.Bold);
            Button.fontColor(AppTheme.PRIMARY);
            Button.backgroundColor(AppTheme.PRIMARY_LIGHT);
            Button.height(50);
            Button.width('100%');
            Button.borderRadius(15);
            Button.onClick(() => {
                if (this.showBack) {
                    router.back();
                }
                else {
                    router.replaceUrl({ url: AppRoutes.HOME });
                }
            });
        }, Button);
        Button.pop();
        Column.pop();
    }
    private async loadQuiz(): Promise<void> {
        this.isLoading = true;
        try {
            const context = getContext(this) as common.UIAbilityContext;
            await this.repository.load(context);
            this.words = this.repository.getWords(this.level);
            this.startQuiz();
        }
        catch (error) {
            this.questions = [];
        }
        finally {
            this.isLoading = false;
        }
    }
    private startQuiz(): void {
        this.questions = QuizGenerator.generate(this.words);
        this.currentIndex = 0;
        this.selectedAnswer = -1;
        this.score = 0;
        this.isFinished = false;
    }
    private selectAnswer(index: number): void {
        if (this.selectedAnswer >= 0) {
            return;
        }
        this.selectedAnswer = index;
        if (index === this.questions[this.currentIndex].correctIndex) {
            this.score += 1;
        }
    }
    private nextQuestion(): void {
        if (this.currentIndex === this.questions.length - 1) {
            this.isFinished = true;
            return;
        }
        this.currentIndex += 1;
        this.selectedAnswer = -1;
    }
    private resultMessage(): string {
        const percentage = this.score / this.questions.length;
        if (percentage >= 0.8) {
            return 'Excellent progress!';
        }
        if (percentage >= 0.5) {
            return 'You are getting there.';
        }
        return 'Review and try again.';
    }
    private optionBackground(question: QuizQuestion, index: number): string {
        if (this.selectedAnswer < 0) {
            return AppTheme.SURFACE;
        }
        if (index === question.correctIndex) {
            return AppTheme.PRIMARY_LIGHT;
        }
        return index === this.selectedAnswer ? AppTheme.ERROR_LIGHT : AppTheme.SURFACE;
    }
    private optionBorder(question: QuizQuestion, index: number): string {
        if (this.selectedAnswer >= 0 && index === question.correctIndex) {
            return AppTheme.SUCCESS;
        }
        if (this.selectedAnswer === index) {
            return AppTheme.ERROR;
        }
        return AppTheme.BORDER;
    }
    private optionLabelBackground(question: QuizQuestion, index: number): string {
        if (this.selectedAnswer >= 0 && index === question.correctIndex) {
            return AppTheme.SUCCESS;
        }
        if (this.selectedAnswer === index) {
            return AppTheme.ERROR;
        }
        return AppTheme.MUTED;
    }
    private optionLabelColor(question: QuizQuestion, index: number): string {
        if (this.selectedAnswer >= 0 && (index === question.correctIndex || index === this.selectedAnswer)) {
            return '#FFFFFF';
        }
        return AppTheme.PRIMARY;
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "QuizPage";
    }
}
registerNamedRoute(() => new QuizPage(undefined, {}), "", { bundleName: "com.example.hskbangla", moduleName: "entry", pagePath: "pages/QuizPage", pageFullPath: "entry/src/main/ets/pages/QuizPage", integratedHsp: "false", moduleType: "followWithHap" });
