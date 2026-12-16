if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface CategoryGrid_Params {
    categories?: CategorySummary[];
    selectedLevel?: string;
}
import router from "@ohos:router";
import { AppRoutes } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
import type { CategorySummary } from '../../viewmodel/HskWord';
export class CategoryGrid extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__categories = new SynchedPropertyObjectOneWayPU(params.categories, this, "categories");
        this.__selectedLevel = new SynchedPropertySimpleOneWayPU(params.selectedLevel, this, "selectedLevel");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: CategoryGrid_Params) {
        if (params.categories === undefined) {
            this.__categories.set([]);
        }
        if (params.selectedLevel === undefined) {
            this.__selectedLevel.set('HSK1');
        }
    }
    updateStateVars(params: CategoryGrid_Params) {
        this.__categories.reset(params.categories);
        this.__selectedLevel.reset(params.selectedLevel);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__categories.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__categories.aboutToBeDeleted();
        this.__selectedLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __categories: SynchedPropertySimpleOneWayPU<CategorySummary[]>;
    get categories() {
        return this.__categories.get();
    }
    set categories(newValue: CategorySummary[]) {
        this.__categories.set(newValue);
    }
    private __selectedLevel: SynchedPropertySimpleOneWayPU<string>;
    get selectedLevel() {
        return this.__selectedLevel.get();
    }
    set selectedLevel(newValue: string) {
        this.__selectedLevel.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Flex.create({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.SpaceBetween });
            Flex.width('100%');
        }, Flex);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const category = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 10 });
                    Column.alignItems(HorizontalAlign.Start);
                    Column.justifyContent(FlexAlign.SpaceBetween);
                    Column.padding(15);
                    Column.height(142);
                    Column.width('48.5%');
                    Column.margin({ bottom: 12 });
                    Column.backgroundColor(AppTheme.SURFACE);
                    Column.border({ width: 1, color: AppTheme.BORDER });
                    Column.borderRadius(18);
                    Column.onClick(() => {
                        router.pushUrl({
                            url: AppRoutes.WORD_LIST,
                            params: { level: this.selectedLevel, category: category.name }
                        });
                    });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.justifyContent(FlexAlign.SpaceBetween);
                    Row.width('100%');
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(index + 1 < 10 ? `0${index + 1}` : `${index + 1}`);
                    Text.fontSize(12);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor(AppTheme.PRIMARY);
                    Text.textAlign(TextAlign.Center);
                    Text.width(32);
                    Text.height(32);
                    Text.backgroundColor(AppTheme.PRIMARY_LIGHT);
                    Text.borderRadius(10);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('›');
                    Text.fontSize(22);
                    Text.fontColor(AppTheme.SECONDARY_TEXT);
                }, Text);
                Text.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(category.name);
                    Text.fontSize(14);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor(AppTheme.TEXT);
                    Text.lineHeight(19);
                    Text.maxLines(3);
                    Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                    Text.width('100%');
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(`${category.count} words`);
                    Text.fontSize(11);
                    Text.fontColor(AppTheme.SECONDARY_TEXT);
                    Text.width('100%');
                }, Text);
                Text.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.categories, forEachItemGenFunction, (category: CategorySummary) => `${this.selectedLevel}-${category.name}`, true, false);
        }, ForEach);
        ForEach.pop();
        Flex.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
