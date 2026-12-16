import { common } from '@kit.AbilityKit';
import router from '@ohos.router';
import { AppRoutes, WordDetailParams } from '../common/constants/AppRoutes';
import { AppTheme } from '../common/constants/AppTheme';
import { PageHeader } from '../view/common/PageHeader';
import { StateView } from '../view/common/StateView';
import { WordRow } from '../view/common/WordRow';
import { HskWord } from '../viewmodel/HskWord';
import { LearningStore } from '../viewmodel/LearningStore';
import { WordRepository } from '../viewmodel/WordRepository';

@Entry
@Component
struct WordDetailPage {
  @State private word: HskWord | null = null;
  @State private relatedWords: HskWord[] = [];
  @State private isFavorite: boolean = false;
  @State private isLearned: boolean = false;
  @State private isLoading: boolean = true;
  private repository: WordRepository = WordRepository.getInstance();
  private learningStore: LearningStore = LearningStore.getInstance();
  private level: string = 'HSK1';
  private wordId: number = 0;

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

  build() {
    Column({ space: 12 }) {
      PageHeader({ title: 'Word details', subtitle: this.word === null ? '' : `${this.word.level} vocabulary` })
      if (this.isLoading) {
        StateView({ title: 'Opening word…', loading: true })
      } else if (this.word === null) {
        StateView({ title: 'Word not found', message: 'Return to the vocabulary list and select another word.' })
      } else {
        Scroll() {
          Column({ space: 18 }) {
            this.wordContent(this.word)
          }
          .padding({ bottom: 24 })
        }
        .layoutWeight(1)
        .scrollBar(BarState.Off)
      }
    }
    .padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING, top: 8 })
    .width('100%')
    .height('100%')
    .backgroundColor(AppTheme.BACKGROUND)
  }

  @Builder
  private wordContent(word: HskWord) {
    Column({ space: 16 }) {
      Row() {
        Text(word.level)
          .fontSize(11)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.PRIMARY)
          .padding({ left: 10, right: 10, top: 6, bottom: 6 })
          .backgroundColor(AppTheme.ACCENT)
          .borderRadius(8)
        if (this.isLearned) {
          Text('Learned')
            .fontSize(11)
            .fontWeight(FontWeight.Medium)
            .fontColor(AppTheme.ACCENT)
        }
      }
      .justifyContent(FlexAlign.SpaceBetween)
      .width('100%')

      Text(word.word)
        .fontSize(72)
        .fontWeight(FontWeight.Bold)
        .fontColor(Color.White)
        .maxLines(2)
        .textAlign(TextAlign.Center)
        .width('100%')
      Text(word.pinyin)
        .fontSize(23)
        .fontColor('#D8E5DF')
      Text(word.category)
        .fontSize(12)
        .fontColor('#D8E5DF')
        .textAlign(TextAlign.Center)
        .maxLines(2)
    }
    .justifyContent(FlexAlign.Center)
    .padding(22)
    .width('100%')
    .height(330)
    .backgroundColor(AppTheme.PRIMARY)
    .borderRadius(26)

    Column({ space: 12 }) {
      Text('BANGLA MEANING')
        .fontSize(10)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.SUCCESS)
        .letterSpacing(1.4)
      Text(word.bangla)
        .fontSize(24)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.TEXT)
        .lineHeight(34)
        .width('100%')
      Text(word.english)
        .fontSize(16)
        .fontColor(AppTheme.SECONDARY_TEXT)
        .lineHeight(24)
        .width('100%')
    }
    .alignItems(HorizontalAlign.Start)
    .padding(20)
    .width('100%')
    .backgroundColor(AppTheme.SURFACE)
    .borderRadius(20)

    Row({ space: 10 }) {
      Button(this.isFavorite ? 'Saved' : 'Save word')
        .fontSize(14)
        .fontWeight(FontWeight.Bold)
        .fontColor(this.isFavorite ? AppTheme.PRIMARY : Color.White)
        .backgroundColor(this.isFavorite ? AppTheme.PRIMARY_LIGHT : AppTheme.PRIMARY)
        .borderRadius(14)
        .height(48)
        .layoutWeight(1)
        .onClick(() => {
          this.toggleFavorite();
        })
      Button(this.isLearned ? 'Learned' : 'Mark learned')
        .fontSize(14)
        .fontWeight(FontWeight.Bold)
        .fontColor(this.isLearned ? Color.White : AppTheme.PRIMARY)
        .backgroundColor(this.isLearned ? AppTheme.SUCCESS : AppTheme.ACCENT)
        .borderRadius(14)
        .height(48)
        .layoutWeight(1)
        .onClick(() => {
          this.toggleLearned();
        })
    }
    .width('100%')

    Button('Practice this level')
      .fontSize(14)
      .fontWeight(FontWeight.Bold)
      .fontColor(AppTheme.PRIMARY)
      .backgroundColor(Color.Transparent)
      .border({ width: 1, color: AppTheme.PRIMARY })
      .borderRadius(14)
      .height(48)
      .width('100%')
      .onClick(() => {
        router.pushUrl({ url: AppRoutes.FLASHCARDS, params: { level: word.level } });
      })

    if (this.relatedWords.length > 0) {
      Column({ space: 12 }) {
        Text('More in this category')
          .fontSize(19)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.TEXT)
          .width('100%')
          .margin({ top: 8 })
        ForEach(this.relatedWords, (item: HskWord) => {
          WordRow({
            item: item,
            saved: this.learningStore.isFavorite(getContext(this) as common.UIAbilityContext, item.key),
            onSelect: (selected: HskWord) => {
              router.pushUrl({
                url: AppRoutes.WORD_DETAIL,
                params: { level: selected.level, id: selected.id }
              });
            }
          })
        }, (item: HskWord) => item.key)
      }
      .width('100%')
    }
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
    } catch (error) {
      this.word = null;
    } finally {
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
}
