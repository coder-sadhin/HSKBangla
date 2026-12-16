import router from '@ohos.router';
import { AppTheme } from '../../common/constants/AppTheme';

@Component
export struct PageHeader {
  @Prop title: string = '';
  @Prop subtitle: string = '';
  @Prop showBack: boolean = true;

  build() {
    Row({ space: 12 }) {
      if (this.showBack) {
        Text('←')
          .fontSize(25)
          .fontColor(AppTheme.TEXT)
          .textAlign(TextAlign.Center)
          .width(44)
          .height(44)
          .backgroundColor(AppTheme.SURFACE)
          .borderRadius(14)
          .onClick(() => {
            router.back();
          })
      }
      Column({ space: 2 }) {
        Text(this.title)
          .fontSize(22)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.TEXT)
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
        if (this.subtitle.length > 0) {
          Text(this.subtitle)
            .fontSize(12)
            .fontColor(AppTheme.SECONDARY_TEXT)
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
        }
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)
    }
    .width('100%')
    .height(64)
  }
}
