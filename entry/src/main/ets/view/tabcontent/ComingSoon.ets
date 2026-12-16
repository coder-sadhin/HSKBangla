import { AppTheme } from '../../common/constants/AppTheme';

@Component
export struct ComingSoon {
  private levels: string[] = ['HSK3', 'HSK4', 'HSK5', 'HSK6'];

  build() {
    Column({ space: 14 }) {
      Column({ space: 4 }) {
        Text('Your learning path')
          .fontSize(20)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.TEXT)
        Text('More vocabulary levels are on the way.')
          .fontSize(12)
          .fontColor(AppTheme.SECONDARY_TEXT)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Flex({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.SpaceBetween }) {
        ForEach(this.levels, (level: string) => {
          Column({ space: 5 }) {
            Text(level)
              .fontSize(16)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppTheme.SECONDARY_TEXT)
            Text('Coming soon')
              .fontSize(10)
              .fontColor(AppTheme.SECONDARY_TEXT)
          }
          .justifyContent(FlexAlign.Center)
          .height(70)
          .width('48.5%')
          .margin({ bottom: 10 })
          .backgroundColor(AppTheme.MUTED)
          .borderRadius(16)
          .opacity(0.75)
        }, (level: string) => level)
      }
    }
    .width('100%')
  }
}
