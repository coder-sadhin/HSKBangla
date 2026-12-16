import { common } from '@kit.AbilityKit';
import router from '@ohos.router';
import { AppRoutes, PracticeParams } from '../common/constants/AppRoutes';
import { AppTheme } from '../common/constants/AppTheme';
import { BottomNav } from '../view/common/BottomNav';
import { PageHeader } from '../view/common/PageHeader';
import { StateView } from '../view/common/StateView';
import { HskWord, QuizQuestion } from '../viewmodel/HskWord';
import { QuizGenerator } from '../viewmodel/QuizGenerator';
import { WordRepository } from '../viewmodel/WordRepository';

interface QuizContentParams {
  question: QuizQuestion;
}

@Entry
@Component
struct QuizPage {
  @State private level: string = 'HSK1';
  @State private questions: QuizQuestion[] = [];
  @State private currentIndex: number = 0;
  @State private selectedAnswer: number = -1;
  @State private score: number = 0;
  @State private isFinished: boolean = false;
  @State private isLoading: boolean = true;
  @State private showBack: boolean = true;
  private words: HskWord[] = [];
  private answerLabels: string[] = ['A', 'B', 'C', 'D'];
  private repository: WordRepository = WordRepository.getInstance();

  aboutToAppear(): void {
    const params = router.getParams() as PracticeParams;
    if (params) {
      this.level = params.level ?? 'HSK1';
      this.showBack = !(params.tabRoot ?? false);
    }
    this.loadQuiz();
  }

  build() {
    Column() {
      Column({ space: 16 }) {
        PageHeader({ title: 'Quick quiz', subtitle: `${this.level} · Choose the English meaning`, showBack: this.showBack })
        if (this.isLoading) {
          StateView({ title: 'Creating your quiz…', loading: true })
        } else if (this.questions.length === 0) {
          StateView({ title: 'Not enough words', message: 'At least four words are needed to create a quiz.' })
        } else if (this.isFinished) {
          this.resultContent()
        } else {
          Scroll() {
            Column({ space: 16 }) {
              this.questionContent({ question: this.questions[this.currentIndex] })
            }
            .width('100%')
            .padding({ bottom: 8 })
          }
          .layoutWeight(1)
          .scrollBar(BarState.Off)
        }
      }
      .padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING, top: 8, bottom: 8 })
      .layoutWeight(1)
      .width('100%')

      BottomNav({ active: 'quiz' })
    }
    .width('100%')
    .height('100%')
    .backgroundColor(AppTheme.BACKGROUND)
  }

  @Builder
  private questionContent(params: QuizContentParams) {
    Row() {
      Text(`Question ${this.currentIndex + 1} of ${this.questions.length}`)
        .fontSize(12)
        .fontColor(AppTheme.SECONDARY_TEXT)
      Text(`${this.score} correct`)
        .fontSize(12)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.SUCCESS)
    }
    .justifyContent(FlexAlign.SpaceBetween)
    .width('100%')

    Row() {
      Row()
        .width(`${((this.currentIndex + 1) / this.questions.length) * 100}%`)
        .height(6)
        .backgroundColor(AppTheme.PRIMARY)
        .borderRadius(3)
    }
    .width('100%')
    .height(6)
    .backgroundColor(AppTheme.MUTED)
    .borderRadius(3)

    Column({ space: 12 }) {
      Text(params.question.word.level)
        .fontSize(10)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.PRIMARY)
        .padding({ left: 10, right: 10, top: 6, bottom: 6 })
        .backgroundColor(AppTheme.ACCENT)
        .borderRadius(8)
      Text(params.question.word.word)
        .fontSize(58)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.TEXT)
        .textAlign(TextAlign.Center)
        .maxLines(2)
      Text(params.question.word.pinyin)
        .fontSize(19)
        .fontColor(AppTheme.SUCCESS)
      Text('What does this word mean?')
        .fontSize(13)
        .fontColor(AppTheme.SECONDARY_TEXT)
    }
    .justifyContent(FlexAlign.Center)
    .padding(20)
    .width('100%')
    .height(235)
    .backgroundColor(AppTheme.SURFACE)
    .borderRadius(24)

    Column({ space: 10 }) {
      ForEach(params.question.options, (option: string, index: number) => {
        Row({ space: 12 }) {
          Text(this.answerLabels[index])
            .fontSize(13)
            .fontWeight(FontWeight.Bold)
            .fontColor(this.optionLabelColor(params.question, index))
            .textAlign(TextAlign.Center)
            .width(32)
            .height(32)
            .backgroundColor(this.optionLabelBackground(params.question, index))
            .borderRadius(10)
          Text(option)
            .fontSize(14)
            .fontWeight(FontWeight.Medium)
            .fontColor(AppTheme.TEXT)
            .lineHeight(20)
            .maxLines(3)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
            .layoutWeight(1)
        }
        .padding(14)
        .width('100%')
        .constraintSize({ minHeight: 64 })
        .backgroundColor(this.optionBackground(params.question, index))
        .border({ width: 1, color: this.optionBorder(params.question, index) })
        .borderRadius(16)
        .enabled(this.selectedAnswer < 0)
        .onClick(() => {
          this.selectAnswer(index);
        })
      }, (option: string, index: number) => `${this.currentIndex}-${index}-${option}`)
    }
    .width('100%')

    if (this.selectedAnswer >= 0) {
      Column({ space: 10 }) {
        Text(this.selectedAnswer === params.question.correctIndex ? 'Correct answer' : 'Keep practicing')
          .fontSize(15)
          .fontWeight(FontWeight.Bold)
          .fontColor(this.selectedAnswer === params.question.correctIndex ? AppTheme.SUCCESS : AppTheme.ERROR)
        Text(`${params.question.word.word} · ${params.question.word.bangla}`)
          .fontSize(14)
          .fontColor(AppTheme.TEXT)
          .textAlign(TextAlign.Center)
          .maxLines(2)
        Button(this.currentIndex === this.questions.length - 1 ? 'See results' : 'Next question')
          .fontSize(14)
          .fontWeight(FontWeight.Bold)
          .fontColor(Color.White)
          .backgroundColor(AppTheme.PRIMARY)
          .height(48)
          .width('100%')
          .borderRadius(14)
          .onClick(() => {
            this.nextQuestion();
          })
      }
      .padding(16)
      .width('100%')
      .backgroundColor(AppTheme.SURFACE)
      .borderRadius(18)
    }
  }

  @Builder
  private resultContent() {
    Column({ space: 18 }) {
      Text('QUIZ COMPLETE')
        .fontSize(11)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.SUCCESS)
        .letterSpacing(1.6)
      Text(`${this.score}/${this.questions.length}`)
        .fontSize(64)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.PRIMARY)
      Text(this.resultMessage())
        .fontSize(23)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.TEXT)
        .textAlign(TextAlign.Center)
      Text(`You answered ${Math.round((this.score / this.questions.length) * 100)}% correctly.`)
        .fontSize(14)
        .fontColor(AppTheme.SECONDARY_TEXT)
      Button('Practice again')
        .fontSize(15)
        .fontWeight(FontWeight.Bold)
        .fontColor(Color.White)
        .backgroundColor(AppTheme.PRIMARY)
        .height(50)
        .width('100%')
        .borderRadius(15)
        .onClick(() => {
          this.startQuiz();
        })
      Button('Back to learning')
        .fontSize(14)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.PRIMARY)
        .backgroundColor(AppTheme.PRIMARY_LIGHT)
        .height(50)
        .width('100%')
        .borderRadius(15)
        .onClick(() => {
          if (this.showBack) {
            router.back();
          } else {
            router.replaceUrl({ url: AppRoutes.HOME });
          }
        })
    }
    .justifyContent(FlexAlign.Center)
    .padding(26)
    .width('100%')
    .layoutWeight(1)
    .backgroundColor(AppTheme.SURFACE)
    .borderRadius(26)
  }

  private async loadQuiz(): Promise<void> {
    this.isLoading = true;
    try {
      const context = getContext(this) as common.UIAbilityContext;
      await this.repository.load(context);
      this.words = this.repository.getWords(this.level);
      this.startQuiz();
    } catch (error) {
      this.questions = [];
    } finally {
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
}
