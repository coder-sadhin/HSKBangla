import router from '@ohos.router';
import { AppRoutes } from '../../common/constants/AppRoutes';
import { AppTheme } from '../../common/constants/AppTheme';

@Component
export struct PracticeShortcuts {
  @Prop selectedLevel: string = 'HSK1';
  @Prop favoriteCount: number = 0;

  build() {
    Row() {
      Column({ space: 7 }) {
        Text('01')
          .fontSize(12)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.SUCCESS)
        Text('Flashcards')
          .fontSize(15)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.TEXT)
        Text('Tap & learn')
          .fontSize(10)
          .fontColor(AppTheme.SECONDARY_TEXT)
      }
      .alignItems(HorizontalAlign.Start)
      .justifyContent(FlexAlign.Center)
      .padding(13)
      .height(112)
      .layoutWeight(1)
      .backgroundColor(AppTheme.SURFACE)
      .border({ width: 1, color: AppTheme.BORDER })
      .borderRadius(17)
      .onClick(() => {
        router.pushUrl({ url: AppRoutes.FLASHCARDS, params: { level: this.selectedLevel } });
      })

      Column({ space: 7 }) {
        Text('02')
          .fontSize(12)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.SUCCESS)
        Text('Quick quiz')
          .fontSize(15)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.TEXT)
        Text('Test yourself')
          .fontSize(10)
          .fontColor(AppTheme.SECONDARY_TEXT)
      }
      .alignItems(HorizontalAlign.Start)
      .justifyContent(FlexAlign.Center)
      .padding(13)
      .height(112)
      .layoutWeight(1)
      .margin({ left: 10, right: 10 })
      .backgroundColor(AppTheme.ACCENT)
      .borderRadius(17)
      .onClick(() => {
        router.pushUrl({ url: AppRoutes.QUIZ, params: { level: this.selectedLevel } });
      })

      Column({ space: 7 }) {
        Text('03')
          .fontSize(12)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.SUCCESS)
        Text('Saved')
          .fontSize(15)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.TEXT)
        Text(`${this.favoriteCount} words`)
          .fontSize(10)
          .fontColor(AppTheme.SECONDARY_TEXT)
      }
      .alignItems(HorizontalAlign.Start)
      .justifyContent(FlexAlign.Center)
      .padding(13)
      .height(112)
      .layoutWeight(1)
      .backgroundColor(AppTheme.SURFACE)
      .border({ width: 1, color: AppTheme.BORDER })
      .borderRadius(17)
      .onClick(() => {
        router.pushUrl({ url: AppRoutes.WORD_LIST, params: { favoritesOnly: true } });
      })
    }
    .width('100%')
  }
}
