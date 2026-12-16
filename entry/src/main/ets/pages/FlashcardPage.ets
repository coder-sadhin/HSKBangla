import { common } from '@kit.AbilityKit';
import router from '@ohos.router';
import { PracticeParams } from '../common/constants/AppRoutes';
import { AppTheme } from '../common/constants/AppTheme';
import { BottomNav } from '../view/common/BottomNav';
import { PageHeader } from '../view/common/PageHeader';
import { StateView } from '../view/common/StateView';
import { HskWord } from '../viewmodel/HskWord';
import { LearningStore } from '../viewmodel/LearningStore';
import { WordRepository } from '../viewmodel/WordRepository';

interface FlashcardContentParams {
  word: HskWord;
}

@Entry
@Component
struct FlashcardPage {
  @State private level: string = 'HSK1';
  @State private deck: HskWord[] = [];
  @State private currentIndex: number = 0;
  @State private revealed: boolean = false;
  @State private currentFavorite: boolean = false;
  @State private currentLearned: boolean = false;
  @State private isLoading: boolean = true;
  @State private showBack: boolean = true;
  private repository: WordRepository = WordRepository.getInstance();
  private learningStore: LearningStore = LearningStore.getInstance();

  aboutToAppear(): void {
    const params = router.getParams() as PracticeParams;
    if (params) {
      this.level = params.level ?? 'HSK1';
      this.showBack = !(params.tabRoot ?? false);
    }
    this.loadDeck();
  }

  build() {
    Column() {
      Column({ space: 14 }) {
        PageHeader({ title: 'Flashcards', subtitle: `${this.level} · Tap the card to reveal`, showBack: this.showBack })
        if (this.isLoading) {
          StateView({ title: 'Preparing your deck…', loading: true })
        } else if (this.deck.length === 0) {
          StateView({ title: 'No words available', message: 'Choose another HSK level and try again.' })
        } else {
          Row() {
            Text(`Card ${this.currentIndex + 1} of ${this.deck.length}`)
              .fontSize(12)
              .fontWeight(FontWeight.Medium)
              .fontColor(AppTheme.SECONDARY_TEXT)
            Text('Shuffle')
              .fontSize(12)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppTheme.PRIMARY)
              .onClick(() => {
                this.shuffleDeck();
              })
          }
          .justifyContent(FlexAlign.SpaceBetween)
          .width('100%')

          Row() {
            Row()
              .width(`${((this.currentIndex + 1) / this.deck.length) * 100}%`)
              .height(6)
              .backgroundColor(AppTheme.PRIMARY)
              .borderRadius(3)
          }
          .width('100%')
          .height(6)
          .backgroundColor(AppTheme.MUTED)
          .borderRadius(3)

          this.flashcard({ word: this.deck[this.currentIndex] })

          Row({ space: 10 }) {
            Button(this.currentFavorite ? 'Saved' : 'Save')
              .fontSize(14)
              .fontWeight(FontWeight.Bold)
              .fontColor(this.currentFavorite ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT)
              .backgroundColor(this.currentFavorite ? AppTheme.PRIMARY_LIGHT : AppTheme.SURFACE)
              .height(46)
              .layoutWeight(1)
              .borderRadius(14)
              .onClick(() => {
                this.toggleFavorite();
              })
            Button(this.currentLearned ? 'Learned' : 'Mark learned')
              .fontSize(14)
              .fontWeight(FontWeight.Bold)
              .fontColor(this.currentLearned ? Color.White : AppTheme.PRIMARY)
              .backgroundColor(this.currentLearned ? AppTheme.SUCCESS : AppTheme.ACCENT)
              .height(46)
              .layoutWeight(1)
              .borderRadius(14)
              .onClick(() => {
                this.toggleLearned();
              })
          }
          .width('100%')

          Row({ space: 12 }) {
            Button('Previous')
              .fontSize(14)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppTheme.PRIMARY)
              .backgroundColor(AppTheme.SURFACE)
              .height(50)
              .layoutWeight(1)
              .borderRadius(15)
              .enabled(this.currentIndex > 0)
              .opacity(this.currentIndex > 0 ? 1 : 0.45)
              .onClick(() => {
                this.previousCard();
              })
            Button(this.currentIndex === this.deck.length - 1 ? 'Start again' : 'Next word')
              .fontSize(14)
              .fontWeight(FontWeight.Bold)
              .fontColor(Color.White)
              .backgroundColor(AppTheme.PRIMARY)
              .height(50)
              .layoutWeight(1.5)
              .borderRadius(15)
              .onClick(() => {
                this.nextCard();
              })
          }
          .width('100%')
        }
      }
      .padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING, top: 8, bottom: 6 })
      .layoutWeight(1)
      .width('100%')

      BottomNav({ active: 'cards' })
    }
    .width('100%')
    .height('100%')
    .backgroundColor(AppTheme.BACKGROUND)
  }

  @Builder
  private flashcard(params: FlashcardContentParams) {
    Column({ space: 14 }) {
      Row() {
        Text(params.word.category)
          .fontSize(11)
          .fontWeight(FontWeight.Medium)
          .fontColor(AppTheme.SUCCESS)
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
          .layoutWeight(1)
        Text(params.word.level)
          .fontSize(10)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.PRIMARY)
          .padding({ left: 9, right: 9, top: 5, bottom: 5 })
          .backgroundColor(AppTheme.PRIMARY_LIGHT)
          .borderRadius(8)
      }
      .width('100%')

      Column({ space: 12 }) {
        Text(params.word.word)
          .fontSize(68)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.TEXT)
          .textAlign(TextAlign.Center)
          .maxLines(2)
        if (this.revealed) {
          Text(params.word.pinyin)
            .fontSize(23)
            .fontColor(AppTheme.SUCCESS)
          Text(params.word.bangla)
            .fontSize(24)
            .fontWeight(FontWeight.Bold)
            .fontColor(AppTheme.TEXT)
            .textAlign(TextAlign.Center)
            .lineHeight(34)
            .maxLines(3)
          Text(params.word.english)
            .fontSize(15)
            .fontColor(AppTheme.SECONDARY_TEXT)
            .textAlign(TextAlign.Center)
            .lineHeight(22)
            .maxLines(3)
        } else {
          Text('Tap to reveal')
            .fontSize(14)
            .fontWeight(FontWeight.Medium)
            .fontColor(AppTheme.PRIMARY)
            .padding({ left: 15, right: 15, top: 9, bottom: 9 })
            .backgroundColor(AppTheme.PRIMARY_LIGHT)
            .borderRadius(11)
        }
      }
      .justifyContent(FlexAlign.Center)
      .layoutWeight(1)
      .width('100%')
    }
    .padding(22)
    .width('100%')
    .layoutWeight(1)
    .backgroundColor(AppTheme.SURFACE)
    .borderRadius(28)
    .shadow({ radius: 18, color: '#0A173F35', offsetY: 8 })
    .onClick(() => {
      this.revealed = !this.revealed;
    })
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
    } catch (error) {
      this.deck = [];
    } finally {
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
}
