if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LearningProgress_Params {
    selectedLevel?: string;
    learnedCount?: number;
    totalCount?: number;
}
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
export class LearningProgress extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__selectedLevel = new SynchedPropertySimpleOneWayPU(params.selectedLevel, this, "selectedLevel");
        this.__learnedCount = new SynchedPropertySimpleOneWayPU(params.learnedCount, this, "learnedCount");
        this.__totalCount = new SynchedPropertySimpleOneWayPU(params.totalCount, this, "totalCount");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LearningProgress_Params) {
        if (params.selectedLevel === undefined) {
            this.__selectedLevel.set('HSK1');
        }
        if (params.learnedCount === undefined) {
            this.__learnedCount.set(0);
        }
        if (params.totalCount === undefined) {
            this.__totalCount.set(0);
        }
    }
    updateStateVars(params: LearningProgress_Params) {
        this.__selectedLevel.reset(params.selectedLevel);
        this.__learnedCount.reset(params.learnedCount);
        this.__totalCount.reset(params.totalCount);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__selectedLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__learnedCount.purgeDependencyOnElmtId(rmElmtId);
        this.__totalCount.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__selectedLevel.aboutToBeDeleted();
        this.__learnedCount.aboutToBeDeleted();
        this.__totalCount.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __selectedLevel: SynchedPropertySimpleOneWayPU<string>;
    get selectedLevel() {
        return this.__selectedLevel.get();
    }
    set selectedLevel(newValue: string) {
        this.__selectedLevel.set(newValue);
    }
    private __learnedCount: SynchedPropertySimpleOneWayPU<number>;
    get learnedCount() {
        return this.__learnedCount.get();
    }
    set learnedCount(newValue: number) {
        this.__learnedCount.set(newValue);
    }
    private __totalCount: SynchedPropertySimpleOneWayPU<number>;
    get totalCount() {
        return this.__totalCount.get();
    }
    set totalCount(newValue: number) {
        this.__totalCount.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 15 });
            Column.padding(18);
            Column.width('100%');
            Column.backgroundColor(AppTheme.SURFACE);
            Column.border({ width: 1, color: AppTheme.BORDER });
            Column.borderRadius(20);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('文');
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.PRIMARY);
            Text.textAlign(TextAlign.Center);
            Text.width(46);
            Text.height(46);
            Text.backgroundColor(AppTheme.ACCENT);
            Text.borderRadius(15);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.selectedLevel} learning progress`);
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.learnedCount} of ${this.totalCount} words learned`);
            Text.fontSize(11);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.percentage()}%`);
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.SUCCESS);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(8);
            Row.backgroundColor(AppTheme.MUTED);
            Row.borderRadius(4);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(`${this.percentage()}%`);
            Row.height(8);
            Row.backgroundColor(AppTheme.SUCCESS);
            Row.borderRadius(4);
        }, Row);
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.progressMessage());
            Text.fontSize(11);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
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
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
