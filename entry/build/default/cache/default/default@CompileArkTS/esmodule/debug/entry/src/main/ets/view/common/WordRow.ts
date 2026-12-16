if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface WordRow_Params {
    item?: HskWord;
    saved?: boolean;
    onSelect?: (item: HskWord) => void;
}
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
import type { HskWord } from '../../viewmodel/HskWord';
export class WordRow extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.item = {
            id: 0,
            word: '',
            pinyin: '',
            english: '',
            bangla: '',
            category: '',
            level: 'HSK1',
            key: ''
        };
        this.__saved = new SynchedPropertySimpleOneWayPU(params.saved, this, "saved");
        this.onSelect = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: WordRow_Params) {
        if (params.item !== undefined) {
            this.item = params.item;
        }
        if (params.saved === undefined) {
            this.__saved.set(false);
        }
        if (params.onSelect !== undefined) {
            this.onSelect = params.onSelect;
        }
    }
    updateStateVars(params: WordRow_Params) {
        this.__saved.reset(params.saved);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__saved.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__saved.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private item: HskWord;
    private __saved: SynchedPropertySimpleOneWayPU<boolean>;
    get saved() {
        return this.__saved.get();
    }
    set saved(newValue: boolean) {
        this.__saved.set(newValue);
    }
    private onSelect: (item: HskWord) => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 14 });
            Row.padding(16);
            Row.width('100%');
            Row.backgroundColor(AppTheme.SURFACE);
            Row.border({ width: 1, color: AppTheme.BORDER });
            Row.borderRadius(16);
            Row.onClick(() => {
                this.onSelect(this.item);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.alignItems(HorizontalAlign.Start);
            Column.width(82);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.item.word);
            Text.fontSize(27);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(AppTheme.TEXT);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.item.pinyin);
            Text.fontSize(13);
            Text.fontColor(AppTheme.SUCCESS);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.item.bangla);
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(AppTheme.TEXT);
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.item.english);
            Text.fontSize(12);
            Text.fontColor(AppTheme.SECONDARY_TEXT);
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.saved) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('Saved');
                        Text.fontSize(10);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(AppTheme.PRIMARY);
                        Text.padding({ left: 8, right: 8, top: 5, bottom: 5 });
                        Text.backgroundColor(AppTheme.PRIMARY_LIGHT);
                        Text.borderRadius(8);
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('›');
                        Text.fontSize(24);
                        Text.fontColor(AppTheme.SECONDARY_TEXT);
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
