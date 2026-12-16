if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface BottomNav_Params {
    active?: string;
    tabs?: NavTab[];
}
import router from "@ohos:router";
import { AppRoutes } from "@normalized:N&&&entry/src/main/ets/common/constants/AppRoutes&";
import { AppTheme } from "@normalized:N&&&entry/src/main/ets/common/constants/AppTheme&";
interface NavTabParams {
    level?: string;
    category?: string;
    favoritesOnly?: boolean;
    tabRoot?: boolean;
}
interface NavTab {
    id: string;
    label: string;
    icon: Resource;
    route: string;
    params: NavTabParams;
}
export class BottomNav extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__active = new SynchedPropertySimpleOneWayPU(params.active, this, "active");
        this.tabs = [
            {
                id: 'home',
                label: 'Home',
                icon: { "id": 16777233, "type": 20000, params: [], "bundleName": "com.example.hskbangla", "moduleName": "entry" },
                route: AppRoutes.HOME,
                params: {}
            },
            {
                id: 'words',
                label: 'Words',
                icon: { "id": 16777236, "type": 20000, params: [], "bundleName": "com.example.hskbangla", "moduleName": "entry" },
                route: AppRoutes.WORD_LIST,
                params: { category: 'All', tabRoot: true }
            },
            {
                id: 'saved',
                label: 'Saved',
                icon: { "id": 16777235, "type": 20000, params: [], "bundleName": "com.example.hskbangla", "moduleName": "entry" },
                route: AppRoutes.WORD_LIST,
                params: { favoritesOnly: true, tabRoot: true }
            },
            {
                id: 'cards',
                label: 'Cards',
                icon: { "id": 16777232, "type": 20000, params: [], "bundleName": "com.example.hskbangla", "moduleName": "entry" },
                route: AppRoutes.FLASHCARDS,
                params: { level: 'HSK1', tabRoot: true }
            },
            {
                id: 'quiz',
                label: 'Quiz',
                icon: { "id": 16777234, "type": 20000, params: [], "bundleName": "com.example.hskbangla", "moduleName": "entry" },
                route: AppRoutes.QUIZ,
                params: { level: 'HSK1', tabRoot: true }
            }
        ];
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: BottomNav_Params) {
        if (params.active === undefined) {
            this.__active.set('home');
        }
        if (params.tabs !== undefined) {
            this.tabs = params.tabs;
        }
    }
    updateStateVars(params: BottomNav_Params) {
        this.__active.reset(params.active);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__active.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__active.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __active: SynchedPropertySimpleOneWayPU<string>;
    get active() {
        return this.__active.get();
    }
    set active(newValue: string) {
        this.__active.set(newValue);
    }
    private tabs: NavTab[];
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ top: 6, bottom: 10 });
            Column.backgroundColor(AppTheme.SURFACE);
            Column.border({ width: { top: 1 }, color: AppTheme.BORDER });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ left: 8, right: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const tab = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 4 });
                    Column.justifyContent(FlexAlign.Center);
                    Column.height(52);
                    Column.layoutWeight(1);
                    Column.onClick(() => {
                        this.openTab(tab);
                    });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.justifyContent(FlexAlign.Center);
                    Row.width(42);
                    Row.height(26);
                    Row.backgroundColor(this.active === tab.id ? AppTheme.ACCENT : Color.Transparent);
                    Row.borderRadius(10);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create(tab.icon);
                    Image.width(19);
                    Image.height(19);
                    Image.fillColor(this.active === tab.id ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT);
                }, Image);
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(tab.label);
                    Text.fontSize(10);
                    Text.fontWeight(this.active === tab.id ? FontWeight.Bold : FontWeight.Medium);
                    Text.fontColor(this.active === tab.id ? AppTheme.PRIMARY : AppTheme.SECONDARY_TEXT);
                }, Text);
                Text.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.tabs, forEachItemGenFunction, (tab: NavTab) => tab.id, false, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        Column.pop();
    }
    private openTab(tab: NavTab): void {
        if (this.active === tab.id) {
            return;
        }
        router.replaceUrl({ url: tab.route, params: tab.params });
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
