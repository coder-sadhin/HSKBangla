import router from '@ohos.router';
import { AppRoutes } from '../../common/constants/AppRoutes';
import { AppTheme } from '../../common/constants/AppTheme';
import { HskWord } from '../../viewmodel/HskWord';

@Component
export struct RecentWords {
  @Prop recentWords: HskWord[] = [];

  build() {
    Column({ space: 13 }) {
      Row() {
        Column({ space: 3 }) {
          Text('Continue learning')
            .fontSize(20)
            .fontWeight(FontWeight.Bold)
            .fontColor(AppTheme.TEXT)
          Text('Pick up where you left off')
            .fontSize(11)
            .fontColor(AppTheme.SECONDARY_TEXT)
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
        Text(`${this.recentWords.length} recent`)
          .fontSize(11)
          .fontWeight(FontWeight.Medium)
          .fontColor(AppTheme.SUCCESS)
      }
      .width('100%')

      Scroll() {
        Row({ space: 12 }) {
          ForEach(this.recentWords, (item: HskWord) => {
            Column({ space: 7 }) {
              Row() {
                Text(item.level)
                  .fontSize(9)
                  .fontWeight(FontWeight.Bold)
                  .fontColor(AppTheme.PRIMARY)
                  .padding({ left: 7, right: 7, top: 4, bottom: 4 })
                  .backgroundColor(AppTheme.PRIMARY_LIGHT)
                  .borderRadius(7)
                Text('›')
                  .fontSize(20)
                  .fontColor(AppTheme.SECONDARY_TEXT)
              }
              .justifyContent(FlexAlign.SpaceBetween)
              .width('100%')

              Text(item.word)
                .fontSize(30)
                .fontWeight(FontWeight.Bold)
                .fontColor(AppTheme.TEXT)
                .maxLines(1)
                .width('100%')
              Text(item.pinyin)
                .fontSize(12)
                .fontColor(AppTheme.SUCCESS)
                .maxLines(1)
                .width('100%')
              Text(item.bangla)
                .fontSize(12)
                .fontColor(AppTheme.SECONDARY_TEXT)
                .maxLines(2)
                .textOverflow({ overflow: TextOverflow.Ellipsis })
                .lineHeight(17)
                .width('100%')
            }
            .alignItems(HorizontalAlign.Start)
            .padding(14)
            .width(156)
            .height(160)
            .backgroundColor(AppTheme.SURFACE)
            .border({ width: 1, color: AppTheme.BORDER })
            .borderRadius(19)
            .onClick(() => {
              router.pushUrl({
                url: AppRoutes.WORD_DETAIL,
                params: { level: item.level, id: item.id }
              });
            })
          }, (item: HskWord) => item.key)
        }
        .padding({ right: 2 })
      }
      .scrollable(ScrollDirection.Horizontal)
      .scrollBar(BarState.Off)
      .width('100%')
    }
    .width('100%')
  }
}
