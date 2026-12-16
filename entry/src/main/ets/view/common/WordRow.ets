import { AppTheme } from '../../common/constants/AppTheme';
import { HskWord } from '../../viewmodel/HskWord';

@Component
export struct WordRow {
  item: HskWord = {
    id: 0,
    word: '',
    pinyin: '',
    english: '',
    bangla: '',
    category: '',
    level: 'HSK1',
    key: ''
  };
  @Prop saved: boolean = false;
  onSelect: (item: HskWord) => void = () => {
  };

  build() {
    Row({ space: 14 }) {
      Column({ space: 3 }) {
        Text(this.item.word)
          .fontSize(27)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.TEXT)
        Text(this.item.pinyin)
          .fontSize(13)
          .fontColor(AppTheme.SUCCESS)
      }
      .alignItems(HorizontalAlign.Start)
      .width(82)

      Column({ space: 5 }) {
        Text(this.item.bangla)
          .fontSize(15)
          .fontWeight(FontWeight.Medium)
          .fontColor(AppTheme.TEXT)
          .maxLines(2)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
        Text(this.item.english)
          .fontSize(12)
          .fontColor(AppTheme.SECONDARY_TEXT)
          .maxLines(2)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)

      if (this.saved) {
        Text('Saved')
          .fontSize(10)
          .fontWeight(FontWeight.Medium)
          .fontColor(AppTheme.PRIMARY)
          .padding({ left: 8, right: 8, top: 5, bottom: 5 })
          .backgroundColor(AppTheme.PRIMARY_LIGHT)
          .borderRadius(8)
      } else {
        Text('›')
          .fontSize(24)
          .fontColor(AppTheme.SECONDARY_TEXT)
      }
    }
    .padding(16)
    .width('100%')
    .backgroundColor(AppTheme.SURFACE)
    .border({ width: 1, color: AppTheme.BORDER })
    .borderRadius(16)
    .onClick(() => {
      this.onSelect(this.item);
    })
  }
}
