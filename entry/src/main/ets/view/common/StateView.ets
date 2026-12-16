import { AppTheme } from '../../common/constants/AppTheme';

@Component
export struct StateView {
  title: string = 'Nothing here yet';
  message: string = '';
  loading: boolean = false;

  build() {
    Column({ space: 10 }) {
      if (this.loading) {
        LoadingProgress()
          .width(36)
          .height(36)
          .color(AppTheme.PRIMARY)
      } else {
        Text('文')
          .fontSize(26)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.PRIMARY)
          .textAlign(TextAlign.Center)
          .width(54)
          .height(54)
          .backgroundColor(AppTheme.PRIMARY_LIGHT)
          .borderRadius(18)
      }
      Text(this.title)
        .fontSize(18)
        .fontWeight(FontWeight.Bold)
        .fontColor(AppTheme.TEXT)
      if (this.message.length > 0) {
        Text(this.message)
          .fontSize(13)
          .fontColor(AppTheme.SECONDARY_TEXT)
          .textAlign(TextAlign.Center)
          .lineHeight(20)
      }
    }
    .justifyContent(FlexAlign.Center)
    .padding(28)
    .width('100%')
    .layoutWeight(1)
  }
}
