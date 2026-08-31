
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/libs/node_component.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'e6dbf+TDB1GV5h01wKup7rx', 'node_component');
// scripts/engines/libs/node_component.ts

"use strict";
/**
 * 节点组件相关方法
 * */
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var loadSceneInterface = /** @class */ (function () {
    function loadSceneInterface(name) {
        this.totalCount = 0;
        this.completed = 0;
        this.name = name;
    }
    return loadSceneInterface;
}());
var mapLoadInfo = /** @class */ (function () {
    function mapLoadInfo() {
    }
    return mapLoadInfo;
}());
var loadScenesArray = /** @class */ (function () {
    function loadScenesArray() {
        this.map = new mapLoadInfo();
        this.m_overEd = false;
    }
    loadScenesArray.prototype.initStart = function () {
    };
    loadScenesArray.prototype.initIng = function () {
        for (var key in this.map) {
            if (this.map[key].totalCount == 0) {
                return true;
            }
        }
        return false;
    };
    /**
     * @param {String} name
     * @param {loadSceneInterface} loadSceneInfo
     * */
    loadScenesArray.prototype.push = function (name, loadSceneInfo) {
        this.map[name] = loadSceneInfo;
    };
    loadScenesArray.prototype.getAllTotalCount = function () {
        var count = 0;
        for (var name in this.map) {
            count += this.map[name].totalCount;
        }
        return count;
    };
    loadScenesArray.prototype.getAllCompletedCount = function () {
        var count = 0;
        for (var name in this.map) {
            count += this.map[name].completed;
        }
        return count;
    };
    loadScenesArray.prototype.setCompleted = function (name, count) {
        this.map[name].completed = count;
    };
    loadScenesArray.prototype.setTotalCount = function (name, count) {
        this.map[name].totalCount = count;
    };
    loadScenesArray.prototype.setLoaded = function (name) {
        this.map[name].completed = this.map[name].totalCount;
    };
    /**
     * @return {Boolean}
     * */
    loadScenesArray.prototype.isLoadOver = function () {
        //防止多次触发
        if (this.m_overEd)
            return false;
        //只触发一次
        this.m_overEd = this.getAllTotalCount() == this.getAllCompletedCount();
        return this.m_overEd;
    };
    return loadScenesArray;
}());
/**
 * 节点和组件方法集合
 * */
var node_component = /** @class */ (function () {
    function node_component() {
    }
    /***
     * @function 下一帧执行
     * @param {cc.Component} com 组件
     * @param {Function} func 函数
     * */
    node_component.nextTickRun = function (com, func) {
        com.scheduleOnce(func, 0);
    };
    /**
     * @function 指定多少帧后执行
     * @param {cc.Component} com 组件
     * @param {Function} func 函数
     * @param {Number} num 帧数
     * */
    node_component.numFpsAfterRun = function (com, func, num) {
        var _this = this;
        var i = num;
        var a = function () {
            _this.nextTickRun(com, function () {
                if (--i <= 0) {
                    func();
                }
                else {
                    a();
                }
            });
        };
        a();
    };
    /**
     * @function 合并加载场景
     * */
    node_component.mergePreLoadScenes = function (sceneNames, onProgress, onLoaded) {
        var loadArray = new loadScenesArray();
        loadArray.initStart();
        var _loop_1 = function (sceneName) {
            loadArray.push(sceneName, new loadSceneInterface(sceneName));
            //
            cc.director.preloadScene(sceneName, function (completedCount, totalCount, item) {
                loadArray.setCompleted(sceneName, completedCount);
                loadArray.setTotalCount(sceneName, totalCount);
                if (loadArray.initIng())
                    return;
                onProgress && onProgress(loadArray.getAllCompletedCount(), loadArray.getAllTotalCount(), item);
            }, function () {
                loadArray.setLoaded(sceneName);
                if (loadArray.initIng())
                    return;
                if (loadArray.isLoadOver()) {
                    onLoaded && onLoaded();
                }
            });
        };
        for (var _i = 0, sceneNames_1 = sceneNames; _i < sceneNames_1.length; _i++) {
            var sceneName = sceneNames_1[_i];
            _loop_1(sceneName);
        }
        //
    };
    /**
      * 加载resources 图片
      * @param url
      * @param spriteComOrSpriteNode
      */
    node_component.loadResourcesPicture = function (url, spriteComOrSpriteNode, bundle) {
        if (bundle === void 0) { bundle = cc.resources; }
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve, reject) {
                        bundle.load(url, cc.SpriteFrame, function (error, spriteFrame) {
                            if (error) {
                                console.error('图片不存在', url);
                                // console.error(error);
                                reject();
                                return;
                            }
                            if (spriteComOrSpriteNode instanceof cc.Node) {
                                var sprite = spriteComOrSpriteNode.getComponent(cc.Sprite) || spriteComOrSpriteNode.addComponent(cc.Sprite);
                                sprite.spriteFrame = spriteFrame;
                            }
                            else if (spriteComOrSpriteNode instanceof cc.Sprite) {
                                spriteComOrSpriteNode.spriteFrame = spriteFrame;
                            }
                            else {
                                throw '加载非图片不能使用此方法';
                            }
                            resolve(spriteFrame);
                        });
                    })];
            });
        });
    };
    /**
     * 加载一张 图片
     * @param url
     */
    node_component.loadSpriteFrame = function (url, bundle) {
        if (bundle === void 0) { bundle = cc.resources; }
        return __awaiter(this, void 0, Promise, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        bundle.load(url, cc.SpriteFrame, function (error, spriteFrame) {
                            if (error) {
                                console.error('图片不存在', url);
                                console.error(error);
                                return;
                            }
                            resolve(spriteFrame);
                        });
                    })];
            });
        });
    };
    /**
     * 获取相对于指定父节点的位置
     * */
    node_component.getPosOfParentNode = function (srcNode, parentNode) {
        var curNode = srcNode;
        var curPos = cc.v2(0, 0);
        while (curNode != parentNode) {
            curPos = curPos.add(curNode.getPosition());
            curNode = curNode.parent;
        }
        return curPos;
    };
    /**
     * 获取指定帧数时的耗时
     * */
    node_component.getTimeOfFps = function (fpsCount) {
        return 1 / 60 /*cc.game.getFrameRate()*/ * fpsCount;
    };
    return node_component;
}());
exports.default = node_component;

cc._RF.pop();
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbGlic1xcbm9kZV9jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOztLQUVLOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVMO0lBS0ksNEJBQVksSUFBSTtRQUhoQixlQUFVLEdBQVcsQ0FBQyxDQUFDO1FBQ3ZCLGNBQVMsR0FBVyxDQUFDLENBQUM7UUFHbEIsSUFBSSxDQUFDLElBQUksR0FBRyxJQUFJLENBQUM7SUFDckIsQ0FBQztJQUNMLHlCQUFDO0FBQUQsQ0FSQSxBQVFDLElBQUE7QUFFRDtJQUFBO0lBRUEsQ0FBQztJQUFELGtCQUFDO0FBQUQsQ0FGQSxBQUVDLElBQUE7QUFFRDtJQUlJO1FBSEEsUUFBRyxHQUFnQixJQUFJLFdBQVcsRUFBRSxDQUFDO1FBQ3JDLGFBQVEsR0FBWSxLQUFLLENBQUM7SUFHMUIsQ0FBQztJQUVELG1DQUFTLEdBQVQ7SUFDQSxDQUFDO0lBRUQsaUNBQU8sR0FBUDtRQUNJLEtBQUssSUFBSSxHQUFHLElBQUksSUFBSSxDQUFDLEdBQUcsRUFBRTtZQUN0QixJQUFJLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsVUFBVSxJQUFJLENBQUMsRUFBRTtnQkFDL0IsT0FBTyxJQUFJLENBQUM7YUFDZjtTQUNKO1FBQ0QsT0FBTyxLQUFLLENBQUM7SUFDakIsQ0FBQztJQUVEOzs7U0FHSztJQUNMLDhCQUFJLEdBQUosVUFBSyxJQUFZLEVBQUUsYUFBaUM7UUFDaEQsSUFBSSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsR0FBRyxhQUFhLENBQUM7SUFDbkMsQ0FBQztJQUVELDBDQUFnQixHQUFoQjtRQUNJLElBQUksS0FBSyxHQUFHLENBQUMsQ0FBQztRQUNkLEtBQUssSUFBSSxJQUFJLElBQUksSUFBSSxDQUFDLEdBQUcsRUFBRTtZQUN2QixLQUFLLElBQUksSUFBSSxDQUFDLEdBQUcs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TyxDQUFDLFdBQVcsRUFBRSxDQUFDLENBQUM7WUFDM0MsT0FBTyxHQUFHLE9BQU8sQ0FBQyxNQUFNLENBQUM7U0FDNUI7UUFDRCxPQUFPLE1BQU0sQ0FBQztJQUNsQixDQUFDO0lBRUQ7O1NBRUs7SUFDRSwyQkFBWSxHQUFuQixVQUFvQixRQUFnQjtRQUNoQyxPQUFPLENBQUMsR0FBRyxFQUFFLENBQUEsMEJBQTBCLEdBQUcsUUFBUSxDQUFDO0lBQ3ZELENBQUM7SUFDTCxxQkFBQztBQUFELENBekhBLEFBeUhDLElBQUE7QUFFRCxrQkFBZSxjQUFjLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIOiKgueCuee7hOS7tuebuOWFs+aWueazlVxuICogKi9cblxuY2xhc3MgbG9hZFNjZW5lSW50ZXJmYWNlIHtcbiAgICBuYW1lOiBzdHJpbmc7XG4gICAgdG90YWxDb3VudDogbnVtYmVyID0gMDtcbiAgICBjb21wbGV0ZWQ6IG51bWJlciA9IDA7XG5cbiAgICBjb25zdHJ1Y3RvcihuYW1lKSB7XG4gICAgICAgIHRoaXMubmFtZSA9IG5hbWU7XG4gICAgfVxufVxuXG5jbGFzcyBtYXBMb2FkSW5mbyB7XG4gICAgW2tleTogc3RyaW5nXTogbG9hZFNjZW5lSW50ZXJmYWNlO1xufVxuXG5jbGFzcyBsb2FkU2NlbmVzQXJyYXkge1xuICAgIG1hcDogbWFwTG9hZEluZm8gPSBuZXcgbWFwTG9hZEluZm8oKTtcbiAgICBtX292ZXJFZDogYm9vbGVhbiA9IGZhbHNlO1xuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgfVxuXG4gICAgaW5pdFN0YXJ0KCkge1xuICAgIH1cblxuICAgIGluaXRJbmcoKTogYm9vbGVhbiB7XG4gICAgICAgIGZvciAobGV0IGtleSBpbiB0aGlzLm1hcCkge1xuICAgICAgICAgICAgaWYgKHRoaXMubWFwW2tleV0udG90YWxDb3VudCA9PSAwKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBwYXJhbSB7U3RyaW5nfSBuYW1lXG4gICAgICogQHBhcmFtIHtsb2FkU2NlbmVJbnRlcmZhY2V9IGxvYWRTY2VuZUluZm9cbiAgICAgKiAqL1xuICAgIHB1c2gobmFtZTogc3RyaW5nLCBsb2FkU2NlbmVJbmZvOiBsb2FkU2NlbmVJbnRlcmZhY2UpIHtcbiAgICAgICAgdGhpcy5tYXBbbmFtZV0gPSBsb2FkU2NlbmVJbmZvO1xuICAgIH1cblxuICAgIGdldEFsbFRvdGFsQ291bnQoKTogbnVtYmVyIHtcbiAgICAgICAgbGV0IGNvdW50ID0gMDtcbiAgICAgICAgZm9yIChsZXQgbmFtZSBpbiB0aGlzLm1hcCkge1xuICAgICAgICAgICAgY291bnQgKz0gdGhpcy5tYXBbbmFtZV0udG90YWxDb3VudDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY291bnQ7XG4gICAgfVxuXG4gICAgZ2V0QWxsQ29tcGxldGVkQ291bnQoKTogbnVtYmVyIHtcbiAgICAgICAgbGV0IGNvdW50ID0gMDtcbiAgICAgICAgZm9yIChsZXQgbmFtZSBpbiB0aGlzLm1hcCkge1xuICAgICAgICAgICAgY291bnQgKz0gdGhpcy5tYXBbbmFtZV0uY29tcGxldGVkO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBjb3VudDtcbiAgICB9XG5cbiAgICBzZXRDb21wbGV0ZWQobmFtZTogc3RyaW5nLCBjb3VudDogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMubWFwW25hbWVdLmNvbXBsZXRlZCA9IGNvdW50O1xuICAgIH1cblxuICAgIHNldFRvdGFsQ291bnQobmFtZTogc3RyaW5nLCBjb3VudDogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMubWFwW25hbWVdLnRvdGFsQ291bnQgPSBjb3VudDtcbiAgICB9XG5cbiAgICBzZXRMb2FkZWQobmFtZTogc3RyaW5nKSB7XG4gICAgICAgIHRoaXMubWFwW25hbWVdLmNvbXBsZXRlZCA9IHRoaXMubWFwW25hbWVdLnRvdGFsQ291bnQ7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQHJldHVybiB7Qm9vbGVhbn1cbiAgICAgKiAqL1xuICAgIGlzTG9hZE92ZXIoKTogYm9vbGVhbiB7XG4gICAgICAgIC8v6Ziy5q2i5aSa5qyh6Kem5Y+RXG4gICAgICAgIGlmICh0aGlzLm1fb3ZlckVkKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIC8v5Y+q6Kem5Y+R5LiA5qyhXG4gICAgICAgIHRoaXMubV9vdmVyRWQgPSB0aGlzLmdldEFsbFRvdGFsQ291bnQoKSA9PSB0aGlzLmdldEFsbENvbXBsZXRlZENvdW50KCk7XG4gICAgICAgIHJldHVybiB0aGlzLm1fb3ZlckVkO1xuICAgIH1cbn1cblxuLyoqXG4gKiDoioLngrnlkoznu4Tku7bmlrnms5Xpm4blkIhcbiAqICovXG5jbGFzcyBub2RlX2NvbXBvbmVudCB7XG4gICAgLyoqKlxuICAgICAqIEBmdW5jdGlvbiDkuIvkuIDluKfmiafooYxcbiAgICAgKiBAcGFyYW0ge2NjLkNvbXBvbmVudH0gY29tIOe7hOS7tlxuICAgICAqIEBwYXJhbSB7RnVuY3Rpb259IGZ1bmMg5Ye95pWwXG4gICAgICogKi9cbiAgICBzdGF0aWMgbmV4dFRpY2tSdW4oY29tOiBjYy5Db21wb25lbnQsIGZ1bmM6IEZ1bmN0aW9uKSB7XG4gICAgICAgIGNvbS5zY2hlZHVsZU9uY2UoZnVuYywgMCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGZ1bmN0aW9uIOaMh+WumuWkmuWwkeW4p+WQjuaJp+ihjFxuICAgICAqIEBwYXJhbSB7Y2MuQ29tcG9uZW50fSBjb20g57uE5Lu2XG4gICAgICogQHBhcmFtIHtGdW5jdGlvbn0gZnVuYyDlh73mlbBcbiAgICAgKiBAcGFyYW0ge051bWJlcn0gbnVtIOW4p+aVsFxuICAgICAqICovXG4gICAgc3RhdGljIG51bUZwc0FmdGVyUnVuKGNvbTogY2MuQ29tcG9uZW50LCBmdW5jOiBGdW5jdGlvbiwgbnVtOiBudW1iZXIpIHtcbiAgICAgICAgbGV0IGkgPSBudW07XG4gICAgICAgIGxldCBhID0gKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5uZXh0VGlja1J1bihjb20sICgpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoLS1pIDw9IDApIHtcbiAgICAgICAgICAgICAgICAgICAgZnVuYygpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGEoKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfTtcbiAgICAgICAgYSgpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBmdW5jdGlvbiDlkIjlubbliqDovb3lnLrmma9cbiAgICAgKiAqL1xuICAgIHN0YXRpYyBtZXJnZVByZUxvYWRTY2VuZXMoc2NlbmVOYW1lczogQXJyYXk8c3RyaW5nPiwgb25Qcm9ncmVzcz86IChjb21wbGV0ZWRDb3VudDogbnVtYmVyLCB0b3RhbENvdW50OiBudW1iZXIsIGl0ZW0/OiBhbnkpID0+IHZvaWQsIG9uTG9hZGVkPzogKCkgPT4gdm9pZCkge1xuICAgICAgICBsZXQgbG9hZEFycmF5ID0gbmV3IGxvYWRTY2VuZXNBcnJheSgpO1xuICAgICAgICBsb2FkQXJyYXkuaW5pdFN0YXJ0KCk7XG4gICAgICAgIGZvciAobGV0IHNjZW5lTmFtZSBvZiBzY2VuZU5hbWVzKSB7XG4gICAgICAgICAgICBsb2FkQXJyYXkucHVzaChzY2VuZU5hbWUsIG5ldyBsb2FkU2NlbmVJbnRlcmZhY2Uoc2NlbmVOYW1lKSk7XG4gICAgICAgICAgICAvL1xuICAgICAgICAgICAgY2MuZGlyZWN0b3IucHJlbG9hZFNjZW5lKHNjZW5lTmFtZSwgKGNvbXBsZXRlZENvdW50LCB0b3RhbENvdW50LCBpdGVtKSA9PiB7XG4gICAgICAgICAgICAgICAgbG9hZEFycmF5LnNldENvbXBsZXRlZChzY2VuZU5hbWUsIGNvbXBsZXRlZENvdW50KTtcbiAgICAgICAgICAgICAgICBsb2FkQXJyYXkuc2V0VG90YWxDb3VudChzY2VuZU5hbWUsIHRvdGFsQ291bnQpO1xuICAgICAgICAgICAgICAgIGlmIChsb2FkQXJyYXkuaW5pdEluZygpKSByZXR1cm47XG4gICAgICAgICAgICAgICAgb25Qcm9ncmVzcyAmJiBvblByb2dyZXNzKGxvYWRBcnJheS5nZXRBbGxDb21wbGV0ZWRDb3VudCgpLCBsb2FkQXJyYXkuZ2V0QWxsVG90YWxDb3VudCgpLCBpdGVtKTtcbiAgICAgICAgICAgIH0sICgpID0+IHtcbiAgICAgICAgICAgICAgICBsb2FkQXJyYXkuc2V0TG9hZGVkKHNjZW5lTmFtZSk7XG4gICAgICAgICAgICAgICAgaWYgKGxvYWRBcnJheS5pbml0SW5nKCkpIHJldHVybjtcbiAgICAgICAgICAgICAgICBpZiAobG9hZEFycmF5LmlzTG9hZE92ZXIoKSkge1xuICAgICAgICAgICAgICAgICAgICBvbkxvYWRlZCAmJiBvbkxvYWRlZCgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIC8vXG4gICAgfVxuXG4gICAvKipcbiAgICAgKiDliqDovb1yZXNvdXJjZXMg5Zu+54mHXG4gICAgICogQHBhcmFtIHVybFxuICAgICAqIEBwYXJhbSBzcHJpdGVDb21PclNwcml0ZU5vZGVcbiAgICAgKi9cbiAgICBzdGF0aWMgYXN5bmMgbG9hZFJlc291cmNlc1BpY3R1cmUodXJsOiBzdHJpbmcsIHNwcml0ZUNvbU9yU3ByaXRlTm9kZTogY2MuU3ByaXRlIHwgY2MuTm9kZSxidW5kbGU6Y2MuQXNzZXRNYW5hZ2VyLkJ1bmRsZT1jYy5yZXNvdXJjZXMpOlByb21pc2U8Y2MuU3ByaXRlRnJhbWU+IHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlPGNjLlNwcml0ZUZyYW1lPigocmVzb2x2ZSxyZWplY3QpPT57XG4gICAgICAgICAgICBidW5kbGUubG9hZCh1cmwsIGNjLlNwcml0ZUZyYW1lLCAoZXJyb3IsIHNwcml0ZUZyYW1lOiBjYy5TcHJpdGVGcmFtZSkgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChlcnJvcikge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCflm77niYfkuI3lrZjlnKgnLCB1cmwpO1xuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmVycm9yKGVycm9yKTtcbiAgICAgICAgICAgICAgICAgICAgcmVqZWN0KCk7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgXG4gICAgICAgICAgICAgICAgaWYgKHNwcml0ZUNvbU9yU3ByaXRlTm9kZSBpbnN0YW5jZW9mIGNjLk5vZGUpIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IHNwcml0ZSA9IHNwcml0ZUNvbU9yU3ByaXRlTm9kZS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKXx8c3ByaXRlQ29tT3JTcHJpdGVOb2RlLmFkZENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICAgICAgICAgICAgICBzcHJpdGUuc3ByaXRlRnJhbWUgPSBzcHJpdGVGcmFtZTtcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHNwcml0ZUNvbU9yU3ByaXRlTm9kZSBpbnN0YW5jZW9mIGNjLlNwcml0ZSkge1xuICAgICAgICAgICAgICAgICAgICBzcHJpdGVDb21PclNwcml0ZU5vZGUuc3ByaXRlRnJhbWUgPSBzcHJpdGVGcmFtZTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aHJvdyAn5Yqg6L296Z2e5Zu+54mH5LiN6IO95L2/55So5q2k5pa55rOVJztcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICByZXNvbHZlKHNwcml0ZUZyYW1lKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDliqDovb3kuIDlvKAg5Zu+54mHXG4gICAgICogQHBhcmFtIHVybFxuICAgICAqL1xuICAgICBzdGF0aWMgYXN5bmMgbG9hZFNwcml0ZUZyYW1lKHVybDogc3RyaW5nLGJ1bmRsZTpjYy5Bc3NldE1hbmFnZXIuQnVuZGxlPWNjLnJlc291cmNlcyk6UHJvbWlzZTxjYy5TcHJpdGVGcmFtZT4ge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2U8Y2MuU3ByaXRlRnJhbWU+KChyZXNvbHZlKT0+e1xuICAgICAgICAgICAgYnVuZGxlLmxvYWQodXJsLCBjYy5TcHJpdGVGcmFtZSwgKGVycm9yLCBzcHJpdGVGcmFtZTogY2MuU3ByaXRlRnJhbWUpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoZXJyb3IpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcign5Zu+54mH5LiN5a2Y5ZyoJywgdXJsKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihlcnJvcik7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICByZXNvbHZlKHNwcml0ZUZyYW1lKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiDojrflj5bnm7jlr7nkuo7mjIflrprniLboioLngrnnmoTkvY3nva5cbiAgICAgKiAqL1xuICAgIHN0YXRpYyBnZXRQb3NPZlBhcmVudE5vZGUoc3JjTm9kZTogY2MuTm9kZSwgcGFyZW50Tm9kZTogY2MuTm9kZSk6IGNjLlZlYzIge1xuICAgICAgICBsZXQgY3VyTm9kZSA9IHNyY05vZGU7XG4gICAgICAgIGxldCBjdXJQb3MgPSBjYy52MigwLCAwKTtcbiAgICAgICAgd2hpbGUgKGN1ck5vZGUgIT0gcGFyZW50Tm9kZSkge1xuICAgICAgICAgICAgY3VyUG9zID0gY3VyUG9zLmFkZChjdXJOb2RlLmdldFBvc2l0aW9uKCkpO1xuICAgICAgICAgICAgY3VyTm9kZSA9IGN1ck5vZGUucGFyZW50O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBjdXJQb3M7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6I635Y+W5oyH5a6a5bin5pWw5pe255qE6ICX5pe2XG4gICAgICogKi9cbiAgICBzdGF0aWMgZ2V0VGltZU9mRnBzKGZwc0NvdW50OiBudW1iZXIpIHtcbiAgICAgICAgcmV0dXJuIDEgLyA2MC8qY2MuZ2FtZS5nZXRGcmFtZVJhdGUoKSovICogZnBzQ291bnQ7XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBub2RlX2NvbXBvbmVudDtcblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuXG5cblxuIl19