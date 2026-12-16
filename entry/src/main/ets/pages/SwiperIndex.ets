import { common } from '@kit.AbilityKit';
import router from '@ohos.router';
import { AppRoutes } from '../common/constants/AppRoutes';
import { AppTheme } from '../common/constants/AppTheme';
import { BottomNav } from '../view/common/BottomNav';
import { CategoryGrid } from '../view/tabcontent/CategoryGrid';
import { ComingSoon } from '../view/tabcontent/ComingSoon';
import { LevelTabs } from '../view/common/LevelTabs';
import { LearningProgress } from '../view/tabcontent/LearningProgress';
import { RecentWords } from '../view/tabcontent/RecentWords';
import { PracticeShortcuts } from '../view/tabcontent/PracticeShortcuts';
import { StateView } from '../view/common/StateView';
import { CategorySummary, HskWord } from '../viewmodel/HskWord';
import { LearningStore } from '../viewmodel/LearningStore';
import { WordRepository } from '../viewmodel/WordRepository';

@Entry
@Component
struct SwiperIndex {
  @State private selectedLevel: string = 'HSK1';
  @State private searchValue: string = '';
  @State private categories: CategorySummary[] = [];
  @State private dailyWord: HskWord | null = null;
  @State private favoriteCount: number = 0;
  @State private levelLearnedCount: number = 0;
  @State private recentWords: HskWord[] = [];
  @State private isLoading: boolean = true;
  @State private loadError: string = '';
  private repository: WordRepository = WordRepository.getInstance();
  private learningStore: LearningStore = LearningStore.getInstance();

  aboutToAppear(): void {
    this.loadData();
  }

  onPageShow(): void {
    if (!this.isLoading) {
      this.refreshLearningStats();
    }
  }

  build() {
    Column() {
      if (this.isLoading) {
        StateView({ title: 'Preparing your vocabulary', message: 'Loading HSK1 and HSK2…', loading: true })
      } else if (this.loadError.length > 0) {
        StateView({ title: 'Unable to load vocabulary', message: this.loadError })
      } else {
        Scroll() {
          Column({ space: 22 }) {
            Row() {
              Column({ space: 5 }) {
                Text('HSK BANGLA')
                  .fontSize(12)
                  .fontWeight(FontWeight.Bold)
                  .fontColor(AppTheme.SUCCESS)
                  .letterSpacing(2)
                Text('Learn Chinese,\none word at a time.')
                  .fontSize(29)
                  .fontWeight(FontWeight.Bold)
                  .fontColor(AppTheme.TEXT)
                  .lineHeight(37)
              }
              .alignItems(HorizontalAlign.Start)
              .layoutWeight(1)

              Column({ space: 2 }) {
                Text(`${this.repository.getWords().length}`)
                  .fontSize(23)
                  .fontWeight(FontWeight.Bold)
                  .fontColor(AppTheme.PRIMARY)
                Text('words')
                  .fontSize(11)
                  .fontColor(AppTheme.SECONDARY_TEXT)
              }
              .justifyContent(FlexAlign.Center)
              .width(66)
              .height(66)
              .backgroundColor(AppTheme.ACCENT)
              .borderRadius(22)
            }
            .width('100%')
            .margin({ top: 14 })

            Search({ value: this.searchValue, placeholder: 'Search Chinese, pinyin, English or Bangla' })
              .searchButton('Search')
              .height(50)
              .width('100%')
              .backgroundColor(AppTheme.SURFACE)
              .border({ width: 1, color: AppTheme.BORDER })
              .placeholderColor(AppTheme.SECONDARY_TEXT)
              .placeholderFont({ size: 13 })
              .textFont({ size: 14 })
              .borderRadius(16)
              .onChange((value: string) => {
                this.searchValue = value;
              })
              .onSubmit((value: string) => {
                if (value.trim().length > 0) {
                  router.pushUrl({
                    url: AppRoutes.WORD_LIST,
                    params: { level: this.selectedLevel, query: value.trim() }
                  });
                }
              })

            if (this.dailyWord !== null) {
              Column({ space: 12 }) {
                Row() {
                  Text('WORD OF THE DAY')
                    .fontSize(10)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(AppTheme.PRIMARY)
                    .letterSpacing(1.4)
                    .padding({ left: 10, right: 10, top: 6, bottom: 6 })
                    .backgroundColor(AppTheme.ACCENT)
                    .borderRadius(8)
                  Text(this.dailyWord.level)
                    .fontSize(11)
                    .fontColor('#D8E5DF')
                }
                .justifyContent(FlexAlign.SpaceBetween)
                .width('100%')

                Column({ space: 3 }) {
                  Text(this.dailyWord.word)
                    .fontSize(48)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(Color.White)
                  Text(this.dailyWord.pinyin)
                    .fontSize(17)
                    .fontColor('#D8E5DF')
                }
                .alignItems(HorizontalAlign.Start)
                .width('100%')

                Text(this.dailyWord.bangla)
                  .fontSize(17)
                  .fontWeight(FontWeight.Medium)
                  .fontColor(Color.White)
                  .maxLines(2)
                  .textOverflow({ overflow: TextOverflow.Ellipsis })
                  .width('100%')
                Text(this.dailyWord.english)
                  .fontSize(13)
                  .fontColor('#D8E5DF')
                  .maxLines(2)
                  .textOverflow({ overflow: TextOverflow.Ellipsis })
                  .width('100%')

                Text('View word  →')
                  .fontSize(13)
                  .fontWeight(FontWeight.Bold)
                  .fontColor(AppTheme.PRIMARY)
                  .padding({ left: 14, right: 14, top: 9, bottom: 9 })
                  .backgroundColor(AppTheme.ACCENT)
                  .borderRadius(11)
                  .onClick(() => {
                    if (this.dailyWord !== null) {
                      router.pushUrl({
                        url: AppRoutes.WORD_DETAIL,
                        params: { level: this.dailyWord.level, id: this.dailyWord.id }
                      });
                    }
                  })
              }
              .alignItems(HorizontalAlign.Start)
              .padding(20)
              .width('100%')
              .backgroundColor(AppTheme.PRIMARY)
              .borderRadius(24)
              .shadow({ radius: 24, color: '#1A173F35', offsetY: 10 })
            }

            LevelTabs({ selectedLevel: $selectedLevel, onChanged: (level: string) => {
              this.selectedLevel = level;
              this.categories = this.repository.getCategories(level);
              this.refreshLearningStats();
            } })

            LearningProgress({
              selectedLevel: this.selectedLevel,
              learnedCount: this.levelLearnedCount,
              totalCount: this.repository.getWords(this.selectedLevel).length
            })

            PracticeShortcuts({ selectedLevel: this.selectedLevel, favoriteCount: this.favoriteCount })

            if (this.recentWords.length > 0) {
              RecentWords({ recentWords: this.recentWords })
            }

            Row() {
              Column({ space: 4 }) {
                Text('Explore by category')
                  .fontSize(20)
                  .fontWeight(FontWeight.Bold)
                  .fontColor(AppTheme.TEXT)
                Text(`${this.repository.getWords(this.selectedLevel).length} words in this level`)
                  .fontSize(11)
                  .fontColor(AppTheme.SECONDARY_TEXT)
              }
              .alignItems(HorizontalAlign.Start)
              .layoutWeight(1)

              Text('All words')
                .fontSize(12)
                .fontWeight(FontWeight.Bold)
                .fontColor(AppTheme.PRIMARY)
                .onClick(() => {
                  router.pushUrl({
                    url: AppRoutes.WORD_LIST,
                    params: { level: this.selectedLevel, category: 'All' }
                  });
                })
            }
            .width('100%')

            CategoryGrid({ categories: this.categories, selectedLevel: this.selectedLevel })
            ComingSoon()

            Text('Made for Chinese · English · Bangla learners')
              .fontSize(11)
              .fontColor(AppTheme.SECONDARY_TEXT)
              .textAlign(TextAlign.Center)
              .width('100%')
              .margin({ top: 4, bottom: 24 })
          }
          .padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING })
          .width('100%')
        }
        .layoutWeight(1)
        .scrollBar(BarState.Off)
      }

      BottomNav({ active: 'home' })
    }
    .width('100%')
    .height('100%')
    .backgroundColor(AppTheme.BACKGROUND)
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
    } catch (error) {
      this.loadError = 'Please restart the app and try again.';
    } finally {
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
}
