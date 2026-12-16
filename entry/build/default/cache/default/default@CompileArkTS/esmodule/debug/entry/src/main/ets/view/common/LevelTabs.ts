if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LevelTabs_Params {
    selectedLevel?: string;
    levels?: string[];
    onChanged?: (level: string) => void;
}
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
export class LevelTabs extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__selectedLevel = new SynchedPropertySimpleTwoWayPU(params.selectedLevel, this, "selectedLevel");
        this.levels = ['HSK1', 'HSK2'];
        this.onChanged = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LevelTabs_Params) {
        if (params.levels !== undefined) {
            this.levels = params.levels;
        }
        if (params.onChanged !== undefined) {
            this.onChanged = params.onChanged;
        }
    }
    updateStateVars(params: LevelTabs_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__selectedLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__selectedLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __selectedLevel: SynchedPropertySimpleTwoWayPU<string>;
    get selectedLevel() {
        return this.__selectedLevel.get();
    }
    set selectedLevel(newValue: string) {
        this.__selectedLevel.set(newValue);
    }
    private levels: string[];
    private onChanged: (level: string) => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.padding(4);
            Row.backgroundColor(AppTheme.MUTED);
            Row.borderRadius(16);
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const level = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(level);
                    Text.textAlign(TextAlign.Center);
                    Text.fontSize(15);
                    Text.fontWeight(this.selectedLevel === level ? FontWeight.Bold : FontWeight.Medium);
                    Text.fontColor(this.selectedLevel === level ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT);
                    Text.backgroundColor(this.selectedLevel === level ? AppTheme.SURFACE : Color.Transparent);
                    Text.borderRadius(12);
                    Text.height(42);
                    Text.layoutWeight(1);
                    Text.onClick(() => {
                        this.selectedLevel = level;
                        this.onChanged(level);
                    });
                }, Text);
                Text.pop();
            };
            this.forEachUpdateFunction(elmtId, this.levels, forEachItemGenFunction, (level: string) => level, false, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
        this.__selectedLevel.resetSource(params.__selectedLevel__Link__Internal);
    }
}
