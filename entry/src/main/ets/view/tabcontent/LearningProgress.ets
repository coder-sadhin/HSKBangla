import { AppTheme } from '../../common/constants/AppTheme';

@Component
export struct LearningProgress {
  @Prop selectedLevel: string = 'HSK1';
  @Prop learnedCount: number = 0;
  @Prop totalCount: number = 0;

  build() {
    Column({ space: 15 }) {
      Row({ space: 12 }) {
        Text('文')
          .fontSize(22)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.PRIMARY)
          .textAlign(TextAlign.Center)
          .width(46)
          .height(46)
          .backgroundColor(AppTheme.ACCENT)
          .borderRadius(15)
        Column({ space: 4 }) {
          Text(`${this.selectedLevel} learning progress`)
            .fontSize(16)
            .fontWeight(FontWeight.Bold)
            .fontColor(AppTheme.TEXT)
          Text(`${this.learnedCount} of ${this.totalCount} words learned`)
            .fontSize(11)
            .fontColor(AppTheme.SECONDARY_TEXT)
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Text(`${this.percentage()}%`)
          .fontSize(20)
          .fontWeight(FontWeight.Bold)
          .fontColor(AppTheme.SUCCESS)
      }
      .width('100%')

      Row() {
        Row()
          .width(`${this.percentage()}%`)
          .height(8)
          .backgroundColor(AppTheme.SUCCESS)
          .borderRadius(4)
      }
      .width('100%')
      .height(8)
      .backgroundColor(AppTheme.MUTED)
      .borderRadius(4)

      Text(this.progressMessage())
        .fontSize(11)
        .fontColor(AppTheme.SECONDARY_TEXT)
        .width('100%')
    }
    .padding(18)
    .width('100%')
    .backgroundColor(AppTheme.SURFACE)
    .border({ width: 1, color: AppTheme.BORDER })
    .borderRadius(20)
  }

  private percentage(): number {
    if (this.totalCount === 0) {
      return 0;
    }
    return Math.round((this.learnedCount / this.totalCount) * 100);
  }

  private progressMessage(): string {
    if (this.learnedCount === 0) {
      return 'Start with flashcards and mark words as you learn them.';
    }
    if (this.learnedCount === this.totalCount && this.totalCount > 0) {
      return 'Level complete. Keep reviewing to strengthen your memory.';
    }
    return `${this.totalCount - this.learnedCount} words left in this level. Keep going.`;
  }
}
