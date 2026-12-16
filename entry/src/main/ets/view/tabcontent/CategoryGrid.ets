import router from '@ohos.router';
import { AppRoutes } from '../../common/constants/AppRoutes';
import { AppTheme } from '../../common/constants/AppTheme';
import { CategorySummary } from '../../viewmodel/HskWord';

@Component
export struct CategoryGrid {
  @Prop categories: CategorySummary[] = [];
  @Prop selectedLevel: string = 'HSK1';

  build() {
    Flex({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.SpaceBetween }) {
      ForEach(this.categories, (category: CategorySummary, index: number) => {
        Column({ space: 10 }) {
          Row() {
            Text(index + 1 < 10 ? `0${index + 1}` : `${index + 1}`)
              .fontSize(12)
              .fontWeight(FontWeight.Bold)
              .fontColor(AppTheme.PRIMARY)
              .textAlign(TextAlign.Center)
              .width(32)
              .height(32)
              .backgroundColor(AppTheme.PRIMARY_LIGHT)
              .borderRadius(10)
            Text('›')
              .fontSize(22)
              .fontColor(AppTheme.SECONDARY_TEXT)
          }
          .justifyContent(FlexAlign.SpaceBetween)
          .width('100%')

          Text(category.name)
            .fontSize(14)
            .fontWeight(FontWeight.Bold)
            .fontColor(AppTheme.TEXT)
            .lineHeight(19)
            .maxLines(3)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
            .width('100%')
          Text(`${category.count} words`)
            .fontSize(11)
            .fontColor(AppTheme.SECONDARY_TEXT)
            .width('100%')
        }
        .alignItems(HorizontalAlign.Start)
        .justifyContent(FlexAlign.SpaceBetween)
        .padding(15)
        .height(142)
        .width('48.5%')
        .margin({ bottom: 12 })
        .backgroundColor(AppTheme.SURFACE)
        .border({ width: 1, color: AppTheme.BORDER })
        .borderRadius(18)
        .onClick(() => {
          router.pushUrl({
            url: AppRoutes.WORD_LIST,
            params: { level: this.selectedLevel, category: category.name }
          });
        })
      }, (category: CategorySummary) => `${this.selectedLevel}-${category.name}`)
    }
    .width('100%')
  }
}
