import { common } from '@kit.AbilityKit';
import router from '@ohos.router';
import { AppRoutes, WordListParams } from '../common/constants/AppRoutes';
import { AppTheme } from '../common/constants/AppTheme';
import { BottomNav } from '../view/common/BottomNav';
import { PageHeader } from '../view/common/PageHeader';
import { StateView } from '../view/common/StateView';
import { WordRow } from '../view/common/WordRow';
import { HskWord } from '../viewmodel/HskWord';
import { LearningStore } from '../viewmodel/LearningStore';
import { WordRepository } from '../viewmodel/WordRepository';

@Entry
@Component
struct WordListPage {
  @State private level: string = 'HSK1';
  @State private category: string = 'All';
  @State private searchValue: string = '';
  @State private favoritesOnly: boolean = false;
  @State private savedOnly: boolean = false;
  @State private sortMode: number = 0;
  @State private words: HskWord[] = [];
  @State private favoriteKeys: string[] = [];
  @State private isLoading: boolean = true;
  @State private loadError: string = '';
  @State private showBack: boolean = true;
  private repository: WordRepository = WordRepository.getInstance();
  private learningStore: LearningStore = LearningStore.getInstance();
  private dataReady: boolean = false;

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

  build() {
    Column() {
      Column({ space: 12 }) {
        PageHeader({ title: this.pageTitle(), subtitle: this.pageSubtitle(), showBack: this.showBack })

        Search({ value: this.searchValue, placeholder: 'Search in this collection' })
          .searchButton('Search')
          .height(48)
          .width('100%')
          .backgroundColor(AppTheme.SURFACE)
          .border({ width: 1, color: AppTheme.BORDER })
          .placeholderColor(AppTheme.SECONDARY_TEXT)
          .placeholderFont({ size: 13 })
          .textFont({ size: 14 })
          .borderRadius(15)
          .onChange((value: string) => {
            this.searchValue = value;
            this.applyFilters();
          })

        if (!this.isLoading && this.loadError.length === 0) {
          Row({ space: 10 }) {
            if (!this.favoritesOnly) {
              Text(this.savedOnly ? 'Saved only · On' : 'Saved only')
                .fontSize(11)
                .fontWeight(FontWeight.Bold)
                .fontColor(this.savedOnly ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT)
                .textAlign(TextAlign.Center)
                .height(40)
                .width(104)
                .backgroundColor(this.savedOnly ? AppTheme.PRIMARY_LIGHT : AppTheme.SURFACE)
                .border({ width: 1, color: this.savedOnly ? AppTheme.SUCCESS : AppTheme.BORDER })
                .borderRadius(12)
                .onClick(() => {
                  this.savedOnly = !this.savedOnly;
                  this.applyFilters();
                })
            }
            Select([{ value: 'Default order' }, { value: 'Pinyin A–Z' }, { value: 'English A–Z' }])
              .selected(this.sortMode)
              .value(this.sortLabel())
              .height(40)
              .layoutWeight(1)
              .backgroundColor(AppTheme.SURFACE)
              .borderRadius(12)
              .font({ size: 12 })
              .onSelect((index: number) => {
                this.sortMode = index;
                this.applyFilters();
              })
          }
          .width('100%')
        }

        if (!this.isLoading && this.loadError.length === 0) {
          Text(`${this.words.length} ${this.words.length === 1 ? 'word' : 'words'}`)
            .fontSize(12)
            .fontColor(AppTheme.SECONDARY_TEXT)
            .width('100%')
        }

        if (this.isLoading) {
          StateView({ title: 'Loading words…', loading: true })
        } else if (this.loadError.length > 0) {
          StateView({ title: 'Unable to load words', message: this.loadError })
        } else if (this.words.length === 0) {
          StateView({ title: this.emptyTitle(), message: this.emptyMessage() })
        } else {
          List({ space: 10 }) {
            ForEach(this.words, (item: HskWord) => {
              ListItem() {
                WordRow({
                  item: item,
                  saved: this.favoriteKeys.includes(item.key),
                  onSelect: (selected: HskWord) => {
                    router.pushUrl({
                      url: AppRoutes.WORD_DETAIL,
                      params: { level: selected.level, id: selected.id }
                    });
                  }
                })
              }
            }, (item: HskWord) => item.key)
          }
          .layoutWeight(1)
          .scrollBar(BarState.Off)
          .padding({ bottom: 4 })
        }
      }
      .padding({ left: AppTheme.PAGE_PADDING, right: AppTheme.PAGE_PADDING, top: 8 })
      .layoutWeight(1)
      .width('100%')

      BottomNav({ active: this.favoritesOnly ? 'saved' : 'words' })
    }
    .width('100%')
    .height('100%')
    .backgroundColor(AppTheme.BACKGROUND)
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
    } catch (error) {
      this.loadError = 'Please go back and try again.';
    } finally {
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
    } else {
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
      sortedWords.sort((left: HskWord, right: HskWord) =>
        WordRepository.normalize(left.pinyin).localeCompare(WordRepository.normalize(right.pinyin)));
    } else if (this.sortMode === 2) {
      sortedWords.sort((left: HskWord, right: HskWord) =>
        left.english.toLowerCase().localeCompare(right.english.toLowerCase()));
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
}
