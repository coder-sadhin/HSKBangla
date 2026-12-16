if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface RecentWords_Params {
    recentWords?: HskWord[];
}
import router from "@ohos:router";
import { AppRoutes } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
import type { HskWord } from '../../viewmodel/HskWord';
export class RecentWords extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__recentWords = new SynchedPropertyObjectOneWayPU(params.recentWords, this, "recentWords");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: RecentWords_Params) {
        if (params.recentWords === undefined) {
            this.__recentWords.set([]);
        }
    }
    updateStateVars(params: RecentWords_Params) {
        this.__recentWords.reset(params.recentWords);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__recentWords.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__recentWords.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __recentWords: SynchedPropertySimpleOneWayPU<HskWord[]>;
    get recentWords() {
        return this.__recentWords.get();
    }
    set recentWords(newValue: HskWord[]) {
        this.__recentWords.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 13 });
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Continue learning');
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Pick up where you left off');
            Text.fontSize(11);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.recentWords.length} recent`);
            Text.fontSize(11);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(AppTheme.SUCCESS);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.scrollable(ScrollDirection.Horizontal);
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.padding({ right: 2 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 7 });
                    Column.alignItems(HorizontalAlign.Start);
                    Column.padding(14);
                    Column.width(156);
                    Column.height(160);
                    Column.backgroundColor(AppTheme.SURFACE);
                    Column.border({ width: 1, color: AppTheme.BORDER });
                    Column.borderRadius(19);
                    Column.onClick(() => {
                        router.pushUrl({
                            url: AppRoutes.WORD_DETAIL,
                            params: { level: item.level, id: item.id }
                        });
                    });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.justifyContent(FlexAlign.SpaceBetween);
                    Row.width('100%');
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.level);
                    Text.fontSize(9);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor(AppTheme.PRIMARY);
                    Text.padding({ left: 7, right: 7, top: 4, bottom: 4 });
                    Text.backgroundColor(AppTheme.PRIMARY_LIGHT);
                    Text.borderRadius(7);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('›');
                    Text.fontSize(20);
                    Text.fontColor(AppTheme.SECONDARY_TEXT);
                }, Text);
                Text.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.word);
                    Text.fontSize(30);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor(AppTheme.TEXT);
                    Text.maxLines(1);
                    Text.width('100%');
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.pinyin);
                    Text.fontSize(12);
                    Text.fontColor(AppTheme.SUCCESS);
                    Text.maxLines(1);
                    Text.width('100%');
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.bangla);
                    Text.fontSize(12);
                    Text.fontColor(AppTheme.SECONDARY_TEXT);
                    Text.maxLines(2);
                    Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                    Text.lineHeight(17);
                    Text.width('100%');
                }, Text);
                Text.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.recentWords, forEachItemGenFunction, (item: HskWord) => item.key, false, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        Scroll.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
