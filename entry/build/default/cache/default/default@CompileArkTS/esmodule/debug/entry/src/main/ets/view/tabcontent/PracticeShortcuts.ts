if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface PracticeShortcuts_Params {
    selectedLevel?: string;
    favoriteCount?: number;
}
import router from "@ohos:router";
import { AppRoutes } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
export class PracticeShortcuts extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__selectedLevel = new SynchedPropertySimpleOneWayPU(params.selectedLevel, this, "selectedLevel");
        this.__favoriteCount = new SynchedPropertySimpleOneWayPU(params.favoriteCount, this, "favoriteCount");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: PracticeShortcuts_Params) {
        if (params.selectedLevel === undefined) {
            this.__selectedLevel.set('HSK1');
        }
        if (params.favoriteCount === undefined) {
            this.__favoriteCount.set(0);
        }
    }
    updateStateVars(params: PracticeShortcuts_Params) {
        this.__selectedLevel.reset(params.selectedLevel);
        this.__favoriteCount.reset(params.favoriteCount);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__selectedLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__favoriteCount.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__selectedLevel.aboutToBeDeleted();
        this.__favoriteCount.aboutToBeDeleted();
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
    private __favoriteCount: SynchedPropertySimpleOneWayPU<number>;
    get favoriteCount() {
        return this.__favoriteCount.get();
    }
    set favoriteCount(newValue: number) {
        this.__favoriteCount.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 7 });
            Column.alignItems(HorizontalAlign.Start);
            Column.justifyContent(FlexAlign.Center);
            Column.padding(13);
            Column.height(112);
            Column.layoutWeight(1);
            Column.backgroundColor(AppTheme.SURFACE);
            Column.border({ width: 1, color: AppTheme.BORDER });
            Column.borderRadius(17);
            Column.onClick(() => {
                router.pushUrl({ url: AppRoutes.FLASHCARDS, params: { level: this.selectedLevel } });
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('01');
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.SUCCESS);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Flashcards');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Tap & learn');
            Text.fontSize(10);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 7 });
            Column.alignItems(HorizontalAlign.Start);
            Column.justifyContent(FlexAlign.Center);
            Column.padding(13);
            Column.height(112);
            Column.layoutWeight(1);
            Column.margin({ left: 10, right: 10 });
            Column.backgroundColor(AppTheme.ACCENT);
            Column.borderRadius(17);
            Column.onClick(() => {
                router.pushUrl({ url: AppRoutes.QUIZ, params: { level: this.selectedLevel } });
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('02');
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.SUCCESS);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Quick quiz');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Test yourself');
            Text.fontSize(10);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 7 });
            Column.alignItems(HorizontalAlign.Start);
            Column.justifyContent(FlexAlign.Center);
            Column.padding(13);
            Column.height(112);
            Column.layoutWeight(1);
            Column.backgroundColor(AppTheme.SURFACE);
            Column.border({ width: 1, color: AppTheme.BORDER });
            Column.borderRadius(17);
            Column.onClick(() => {
                router.pushUrl({ url: AppRoutes.WORD_LIST, params: { favoritesOnly: true } });
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('03');
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.SUCCESS);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Saved');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.favoriteCount} words`);
            Text.fontSize(10);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
