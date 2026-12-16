import router from '@ohos.router';
import { AppRoutes } from '../../common/constants/AppRoutes';
import { AppTheme } from '../../common/constants/AppTheme';

interface NavTabParams {
  level?: string;
  category?: string;
  favoritesOnly?: boolean;
  tabRoot?: boolean;
}

interface NavTab {
  id: string;
  label: string;
  icon: Resource;
  route: string;
  params: NavTabParams;
}

@Component
export struct BottomNav {
  @Prop active: string = 'home';

  private tabs: NavTab[] = [
    {
      id: 'home',
      label: 'Home',
      icon: $r('app.media.ic_nav_home'),
      route: AppRoutes.HOME,
      params: {}
    },
    {
      id: 'words',
      label: 'Words',
      icon: $r('app.media.ic_nav_words'),
      route: AppRoutes.WORD_LIST,
      params: { category: 'All', tabRoot: true }
    },
    {
      id: 'saved',
      label: 'Saved',
      icon: $r('app.media.ic_nav_saved'),
      route: AppRoutes.WORD_LIST,
      params: { favoritesOnly: true, tabRoot: true }
    },
    {
      id: 'cards',
      label: 'Cards',
      icon: $r('app.media.ic_nav_cards'),
      route: AppRoutes.FLASHCARDS,
      params: { level: 'HSK1', tabRoot: true }
    },
    {
      id: 'quiz',
      label: 'Quiz',
      icon: $r('app.media.ic_nav_quiz'),
      route: AppRoutes.QUIZ,
      params: { level: 'HSK1', tabRoot: true }
    }
  ];

  build() {
    Column() {
      Row() {
        ForEach(this.tabs, (tab: NavTab) => {
          Column({ space: 4 }) {
            Row() {
              Image(tab.icon)
                .width(19)
                .height(19)
                .fillColor(this.active === tab.id ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT)
            }
            .justifyContent(FlexAlign.Center)
            .width(42)
            .height(26)
            .backgroundColor(this.active === tab.id ? AppTheme.ACCENT : Color.Transparent)
            .borderRadius(10)

            Text(tab.label)
              .fontSize(10)
              .fontWeight(this.active === tab.id ? FontWeight.Bold : FontWeight.Medium)
              .fontColor(this.active === tab.id ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT)
          }
          .justifyContent(FlexAlign.Center)
          .height(52)
          .layoutWeight(1)
          .onClick(() => {
            this.openTab(tab);
          })
        }, (tab: NavTab) => tab.id)
      }
      .width('100%')
      .padding({ left: 8, right: 8 })
    }
    .width('100%')
    .padding({ top: 6, bottom: 10 })
    .backgroundColor(AppTheme.SURFACE)
    .border({ width: { top: 1 }, color: AppTheme.BORDER })
  }

  private openTab(tab: NavTab): void {
    if (this.active === tab.id) {
      return;
    }
    router.replaceUrl({ url: tab.route, params: tab.params });
  }
}
