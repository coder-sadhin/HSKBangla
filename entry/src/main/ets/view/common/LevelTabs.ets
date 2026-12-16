import { AppTheme } from '../../common/constants/AppTheme';

@Component
export struct LevelTabs {
  @Link selectedLevel: string;
  private levels: string[] = ['HSK1', 'HSK2'];
  onChanged: (level: string) => void = () => {
  };

  build() {
    Row() {
      ForEach(this.levels, (level: string) => {
        Text(level)
          .textAlign(TextAlign.Center)
          .fontSize(15)
          .fontWeight(this.selectedLevel === level ? FontWeight.Bold : FontWeight.Medium)
          .fontColor(this.selectedLevel === level ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT)
          .backgroundColor(this.selectedLevel === level ? AppTheme.SURFACE : Color.Transparent)
          .borderRadius(12)
          .height(42)
          .layoutWeight(1)
          .onClick(() => {
            this.selectedLevel = level;
            this.onChanged(level);
          })
      }, (level: string) => level)
    }
    .padding(4)
    .backgroundColor(AppTheme.MUTED)
    .borderRadius(16)
    .width('100%')
  }
}
