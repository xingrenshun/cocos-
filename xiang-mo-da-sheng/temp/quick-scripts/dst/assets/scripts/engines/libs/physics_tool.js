
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engines/libs/physics_tool.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '37215Xd7E9LzqOQY7ank8R7', 'physics_tool');
// scripts/engines/libs/physics_tool.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * 物理引擎方法集合
 * */
var node_component_1 = require("./node_component");
var physics_tool = /** @class */ (function () {
    function physics_tool() {
    }
    physics_tool.openPhysics = function (print) {
        if (print === void 0) { print = false; }
        //开启物理系统
        cc.director.getPhysicsManager().enabled = true;
        // 打印信息
        if (print) {
            cc.director.getPhysicsManager().debugDrawFlags = //cc.PhysicsManager.DrawBits.e_aabbBit |
                cc.PhysicsManager.DrawBits.e_jointBit |
                    cc.PhysicsManager.DrawBits.e_shapeBit;
        }
    };
    physics_tool.openCollision = function (print) {
        if (print === void 0) { print = false; }
        //
        var manager = cc.director.getCollisionManager();
        manager.enabled = true;
        manager.enabledDebugDraw = print;
        // manager.enabledDrawBoundingBox = print;
    };
    physics_tool.closePhysics = function () {
        cc.director.getPhysicsManager().enabled = false;
    };
    /**
     * @function 设置刚体线性速度 外部调用后需用原刚体赋值
     * @param {cc.RigidBody} rigidBody 原刚体
     * @param {cc.Vec2} v 线性速度
     * @param {Boolean} isPlus 是否为变化值（是为加速度，否为直接赋值速度）
     * @return {cc.RigidBody} 原刚体
     * */
    physics_tool.setRigidBodyLinearVelocity = function (rigidBody, v, isPlus) {
        if (v === void 0) { v = cc.v2(); }
        if (isPlus === void 0) { isPlus = false; }
        var velocity = rigidBody;
        if (isPlus) {
            v.x += velocity.linearVelocity.x;
            v.y += velocity.linearVelocity.y;
        }
        velocity.linearVelocity = v;
        return velocity;
    };
    /**
     * @function 显示抛物线
     * @param {cc.Graphics} graphics 绘图组件
     * @param {cc.Vec2} linearVelocity 计算时线性速度
     * @param {cc.Vec2} startPos 起始坐标
     * @param {Number} G 重力值 cocos如不特意指定 传 cc.director.getPhysicsManager().gravity.y 即可
     * @param {Boolean} xu 是否用虚线显示 是虚线 否实线
     */
    physics_tool.showParabola = function (graphic, linearVelocity, startPos, G, xu) {
        graphic.clear();
        //
        var dt = 0.05; //刷新率
        var maxLine = Math.max(linearVelocity.x, linearVelocity.y);
        //
        if (maxLine > 2000)
            dt = 0.02;
        else if (maxLine > 1000)
            dt = 0.03;
        //虚线
        var xuMoveTo = false;
        //
        for (var count = 0; count < 150; count++) {
            var time = dt * count;
            // s = v_x * t
            var dx = linearVelocity.x * time;
            // h = v_y * t + 0.5 * a * t * t
            var dy = linearVelocity.y * time + 0.5 * G * 1 * time * time;
            // 当前时间点坐标
            var targetX = startPos.x + dx;
            var targetY = startPos.y + dy;
            //
            if (xu) {
                if (xuMoveTo) {
                    graphic.lineTo(targetX, targetY);
                    xuMoveTo = false;
                }
                else {
                    graphic.moveTo(targetX, targetY);
                    xuMoveTo = true;
                }
            }
            else {
                if (count == 0) {
                    graphic.moveTo(targetX, targetY);
                }
                else {
                    graphic.lineTo(targetX, targetY);
                }
            }
        }
        graphic.stroke();
    };
    /**
     * 计算被炸飞时的线性速度
     * @param BombPos 爆炸位置
     * @param KnockPos 被炸位置
     * @param mass 被炸节点质量
     * @param power 指定爆炸半径
     * @param boom_power_time 爆炸威力
     * @return 被炸的线性速度变化
     */
    physics_tool.calcBombLinearV = function (BombPos, KnockPos, mass, power, boom_power_time) {
        if (power === void 0) { power = null; }
        if (boom_power_time === void 0) { boom_power_time = cc.v2(1, 1); }
        var distance = this.calcTowPointDistance(BombPos, KnockPos);
        //爆炸半径
        if (distance >= power) {
            return cc.v2(0, 0);
        }
        //按距离计算速度
        var p = 1 - distance / power;
        var x = KnockPos.x - BombPos.x;
        var y = KnockPos.y - BombPos.y;
        var absX = boom_power_time.x * x * p;
        var absY = boom_power_time.y * y * p;
        absX /= Math.sqrt(mass);
        absY /= Math.sqrt(mass);
        //
        return cc.v2(absX, absY);
    };
    //此方法多余写了 cc.Vec2 有提供计算
    physics_tool.calcTowPointDistance = function (p1, p2) {
        var dx = Math.abs(p2.x - p1.x);
        var dy = Math.abs(p2.y - p1.y);
        var dz = Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2));
        return dz;
    };
    //弧度转角度
    physics_tool.radianToAngle = function (radian) {
        return radian * 180 / Math.PI;
    };
    //角度转弧度
    physics_tool.angleTorDian = function (angle) {
        return angle * Math.PI / 180;
    };
    /**
     * @function 碰撞过程中修改碰撞物位置
     * @param {cc.Component} 节点所在组件或父组件
     * @param {cc.Node} node
     * @param {cc.Vec2} pos
     */
    physics_tool.cheatColliderPos = function (component, node, pos) {
        var PHY = cc.director.getPhysicsManager();
        if (!PHY.enabled) {
            console.warn('#151 警告 非物理引擎激活状态下不建议此方法');
            return;
        }
        PHY.enabled = false;
        //物理引擎线程中，不能直接修改位置，须暂时后下一秒修改
        node_component_1.default.nextTickRun(component, function () {
            node.setPosition(pos);
            PHY.enabled = true;
        });
    };
    return physics_tool;
}());
exports.default = physics_tool;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZW5naW5lc1xcbGlic1xccGh5c2ljc190b29sLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7O0tBRUs7QUFDTCxtREFBOEM7QUFFOUM7SUFBQTtJQTJKQSxDQUFDO0lBMUppQix3QkFBVyxHQUF6QixVQUEwQixLQUFzQjtRQUF0QixzQkFBQSxFQUFBLGFBQXNCO1FBQzVDLFFBQVE7UUFDUixFQUFFLENBQUMsUUFBUSxDQUFDLGlCQUFpQixFQUFFLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztRQUMvQyxPQUFPO1FBQ1AsSUFBSSxLQUFLLEVBQUU7WUFDUCxFQUFFLENBQUMsUUFBUSxDQUFDLGlCQUFpQixFQUFFLENBQUMsY0FBYyxHQUFHLHdDQUF3QztnQkFDckYsRUFBRSxDQUFDLGNBQWMsQ0FBQyxRQUFRLENBQUMsVUFBVTtvQkFDckMsRUFBRSxDQUFDLGNBQWMsQ0FBQyxRQUFRLENBQUMsVUFBVSxDQUN4QztTQUNKO0lBQ0wsQ0FBQztJQUVhLDBCQUFhLEdBQTNCLFVBQTRCLEtBQXNCO1FBQXRCLHNCQUFBLEVBQUEsYUFBc0I7UUFDOUMsRUFBRTtRQUNGLElBQUksT0FBTyxHQUFHLEVBQUUsQ0FBQyxRQUFRLENBQUMsbUJBQW1CLEVBQUUsQ0FBQztRQUNoRCxPQUFPLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztRQUN2QixPQUFPLENBQUMsZ0JBQWdCLEdBQUcsS0FBSyxDQUFDO1FBQ2pDLDBDQUEwQztJQUM5QyxDQUFDO0lBRWEseUJBQVksR0FBMUI7UUFDSSxFQUFFLENBQUMsUUFBUSxDQUFDLGlCQUFpQixFQUFFLENBQUMsT0FBTyxHQUFHLEtBQUssQ0FBQztJQUNwRCxDQUFDO0lBRUQ7Ozs7OztTQU1LO0lBQ1MsdUNBQTBCLEdBQXhDLFVBQXlDLFNBQXVCLEVBQUUsQ0FBVyxFQUFFLE1BQWM7UUFBM0Isa0JBQUEsRUFBQSxJQUFJLEVBQUUsQ0FBQyxFQUFFLEVBQUU7UUFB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UUFFdEQsT0FBTyxFQUFFLENBQUM7SUFDZCxDQUFDO0lBRUQsT0FBTztJQUNPLDBCQUFhLEdBQTNCLFVBQTRCLE1BQWM7UUFDdEMsT0FBTyxNQUFNLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQyxFQUFFLENBQUM7SUFDbEMsQ0FBQztJQUVELE9BQU87SUFDTyx5QkFBWSxHQUExQixVQUEyQixLQUFhO1FBQ3BDLE9BQU8sS0FBSyxHQUFHLElBQUksQ0FBQyxFQUFFLEdBQUcsR0FBRyxDQUFDO0lBQ2pDLENBQUM7SUFFRDs7Ozs7T0FLRztJQUNXLDZCQUFnQixHQUE5QixVQUErQixTQUFTLEVBQUUsSUFBSSxFQUFFLEdBQUc7UUFDL0MsSUFBSSxHQUFHLEdBQUcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxpQkFBaUIsRUFBRSxDQUFDO1FBQzFDLElBQUksQ0FBQyxHQUFHLENBQUMsT0FBTyxFQUFFO1lBQ2QsT0FBTyxDQUFDLElBQUksQ0FBQywwQkFBMEIsQ0FBQyxDQUFDO1lBQ3pDLE9BQU87U0FDVjtRQUNELEdBQUcsQ0FBQyxPQUFPLEdBQUcsS0FBSyxDQUFDO1FBQ3BCLDRCQUE0QjtRQUM1Qix3QkFBYyxDQUFDLFdBQVcsQ0FBQyxTQUFTLEVBQUU7WUFDbEMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxHQUFHLENBQUMsQ0FBQztZQUN0QixHQUFHLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztRQUN2QixDQUFDLENBQUMsQ0FBQztJQUNQLENBQUM7SUFDTCxtQkFBQztBQUFELENBM0pBLEFBMkpDLElBQUE7QUFFRCxrQkFBZSxZQUFZLENBQUMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIOeJqeeQhuW8leaTjuaWueazlembhuWQiFxuICogKi9cbmltcG9ydCBub2RlX2NvbXBvbmVudCBmcm9tIFwiLi9ub2RlX2NvbXBvbmVudFwiO1xuXG5jbGFzcyBwaHlzaWNzX3Rvb2wge1xuICAgIHB1YmxpYyBzdGF0aWMgb3BlblBoeXNpY3MocHJpbnQ6IGJvb2xlYW4gPSBmYWxzZSkge1xuICAgICAgICAvL+W8gOWQr+eJqeeQhuezu+e7n1xuICAgICAgICBjYy5kaXJlY3Rvci5nZXRQaHlzaWNzTWFuYWdlcigpLmVuYWJsZWQgPSB0cnVlO1xuICAgICAgICAvLyDmiZPljbDkv6Hmga9cbiAgICAgICAgaWYgKHByaW50KSB7XG4gICAgICAgICAgICBjYy5kaXJlY3Rvci5nZXRQaHlzaWNzTWFuYWdlcigpLmRlYnVnRHJhd0ZsYWdzID0gLy9jYy5QaHlzaWNzTWFuYWdlci5EcmF3Qml0cy5lX2FhYmJCaXQgfFxuICAgICAgICAgICAgICAgIGNjLlBoeXNpY3NNYW5hZ2VyLkRyYXdCaXRzLmVfam9pbnRCaXQgfFxuICAgICAgICAgICAgICAgIGNjLlBoeXNpY3NNYW5hZ2VyLkRyYXdCaXRzLmVfc2hhcGVCaXRcbiAgICAgICAgICAgIDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHB1YmxpYyBzdGF0aWMgb3BlbkNvbGxpc2lvbihwcmludDogYm9vbGVhbiA9IGZhbHNlKSB7XG4gICAgICAgIC8vXG4gICAgICAgIGxldCBtYW5hZ2VyID0gY2MuZGlyZWN0b3IuZ2V0Q29sbGlzaW9uTWFuYWdlcigpO1xuICAgICAgICBtYW5hZ2VyLmVuYWJsZWQgPSB0cnVlO1xuICAgICAgICBtYW5hZ2VyLmVuYWJsZWREZWJ1Z0RyYXcgPSBwcmludDtcbiAgICAgICAgLy8gbWFuYWdlci5lbmFibGVkRHJhd0JvdW5kaW5nQm94ID0gcHJpbnQ7XG4gICAgfVxuXG4gICAgcHVibGljIHN0YXRpYyBjbG9zZVBoeXNpY3MoKSB7XG4gICAgICAgIGNjLmRpcmVjdG9yLmdldFBoeXNpY3NNYW5hZ2VyKCkuZW5hYmxlZCA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBmdW5jdGlvbiDorr7nva7liJrkvZPnur/mgKfpgJ/luqYg5aSW6YOo6LCD55So5ZCO6ZyA55So5Y6f5Yia5L2T6LWL5YC8XG4gICAgICogQHBhcmFtIHtjYy5SaWdpZEJvZHl9IHJpZ2lkQm9keSDljp/liJrkvZNcbiAgICAgKiBAcGFyYW0ge2NjLlZlYzJ9IHYg57q/5oCn6YCf5bqmXG4gICAgICogQHBhcmFtIHtCb29sZWFufSBpc1BsdXMg5piv5ZCm5Li65Y+Y5YyW5YC877yI5piv5Li65Yqg6YCf5bqm77yM5ZCm5Li655u05o6l6LWL5YC86YCf5bqm77yJXG4gICAgICogQHJldHVybiB7Y2MuUmlnaWRCb2R5fSDljp/liJrkvZNcbiAgICAgKiAqL1xuICAgIHB1YmxpYyBzdGF0aWMgc2V0UmlnaWRCb2R5TGluZWFyVmVsb2NpdHkocmlnaWRCb2R5OiBjYy5SaWdpZEJvZHksIHYgPSBjYy52MigpLCBpc1BsdXMgPSBmYWxzZSk6IGNjLlJpZ2lkQm9keSB7XG4gICAgICAgIGxldCB2ZWxvY2l0eSA9IHJpZ2lkQm9keTtcbiAgICAgICAgaWYgKGlzUGx1cykge1xuICAgICAgICAgICAgdi54ICs9IHZlbG9jaXR5LmxpbmVhclZlbG9jaXR5Lng7XG4gICAgICAgICAgICB2LnkgKz0gdmVsb2NpdHkubGluZWFyVmVsb2NpdHkueTtcbiAgICAgICAgfVxuICAgICAgICB2ZWxvY2l0eS5saW5lYXJWZWxvY2l0eSA9IHY7XG4gICAgICAgIHJldHVybiB2ZWxvY2l0eTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZnVuY3Rpb24g5pi+56S65oqb54mp57q/XG4gICAgICogQHBhcmFtIHtjYy5HcmFwaGljc30gZ3JhcGhpY3Mg57uY5Zu+57uE5Lu2XG4gICAgICogQHBhcmFtIHtjYy5WZWMyfSBsaW5lYXJWZWxvY2l0eSDorqHnrpfml7bnur/mgKfpgJ/luqZcbiAgICAgKiBAcGFyYW0ge2NjLlZlYzJ9IHN0YXJ0UG9zIOi1t+Wni+WdkOagh1xuICAgICAqIEBwYXJhbSB7TnVtYmVyfSBHIOmHjeWKm+WAvCBjb2Nvc+WmguS4jeeJueaEj+aMh+WumiDkvKAgY2MuZGlyZWN0b3IuZ2V0UGh5c2ljc01hbmFnZXIoKS5ncmF2aXR5Lnkg5Y2z5Y+vXG4gICAgICogQHBhcmFtIHtCb29sZWFufSB4dSDmmK/lkKbnlKjomZrnur/mmL7npLog5piv6Jma57q/IOWQpuWunue6v1xuICAgICAqL1xuICAgIHB1YmxpYyBzdGF0aWMgc2hvd1BhcmFib2xhKGdyYXBoaWM6IGNjLkdyYXBoaWNzLCBsaW5lYXJWZWxvY2l0eTogY2MuVmVjMiwgc3RhcnRQb3M6IGNjLlZlYzIsIEc6IG51bWJlciwgeHU6IGJvb2xlYW4pIHtcbiAgICAgICAgZ3JhcGhpYy5jbGVhcigpO1xuICAgICAgICAvL1xuICAgICAgICBsZXQgZHQgPSAwLjA1OyAvL+WIt+aWsOeOh1xuICAgICAgICBsZXQgbWF4TGluZSA9IE1hdGgubWF4KGxpbmVhclZlbG9jaXR5LngsIGxpbmVhclZlbG9jaXR5LnkpO1xuICAgICAgICAvL1xuICAgICAgICBpZiAobWF4TGluZSA+IDIwMDApIGR0ID0gMC4wMjtcbiAgICAgICAgZWxzZSBpZiAobWF4TGluZSA+IDEwMDApIGR0ID0gMC4wMztcbiAgICAgICAgLy/omZrnur9cbiAgICAgICAgbGV0IHh1TW92ZVRvID0gZmFsc2U7XG4gICAgICAgIC8vXG4gICAgICAgIGZvciAobGV0IGNvdW50ID0gMDsgY291bnQgPCAxNTA7IGNvdW50KyspIHtcbiAgICAgICAgICAgIGNvbnN0IHRpbWUgPSBkdCAqIGNvdW50O1xuICAgICAgICAgICAgLy8gcyA9IHZfeCAqIHRcbiAgICAgICAgICAgIGNvbnN0IGR4ID0gbGluZWFyVmVsb2NpdHkueCAqIHRpbWU7XG4gICAgICAgICAgICAvLyBoID0gdl95ICogdCArIDAuNSAqIGEgKiB0ICogdFxuICAgICAgICAgICAgY29uc3QgZHkgPSBsaW5lYXJWZWxvY2l0eS55ICogdGltZSArIDAuNSAqIEcgKiAxICogdGltZSAqIHRpbWU7XG4gICAgICAgICAgICAvLyDlvZPliY3ml7bpl7TngrnlnZDmoIdcbiAgICAgICAgICAgIGNvbnN0IHRhcmdldFggPSBzdGFydFBvcy54ICsgZHg7XG4gICAgICAgICAgICBjb25zdCB0YXJnZXRZID0gc3RhcnRQb3MueSArIGR5O1xuICAgICAgICAgICAgLy9cbiAgICAgICAgICAgIGlmICh4dSkge1xuICAgICAgICAgICAgICAgIGlmICh4dU1vdmVUbykge1xuICAgICAgICAgICAgICAgICAgICBncmFwaGljLmxpbmVUbyh0YXJnZXRYLCB0YXJnZXRZKTtcbiAgICAgICAgICAgICAgICAgICAgeHVNb3ZlVG8gPSBmYWxzZTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBncmFwaGljLm1vdmVUbyh0YXJnZXRYLCB0YXJnZXRZKTtcbiAgICAgICAgICAgICAgICAgICAgeHVNb3ZlVG8gPSB0cnVlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgaWYgKGNvdW50ID09IDApIHtcbiAgICAgICAgICAgICAgICAgICAgZ3JhcGhpYy5tb3ZlVG8odGFyZ2V0WCwgdGFyZ2V0WSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgZ3JhcGhpYy5saW5lVG8odGFyZ2V0WCwgdGFyZ2V0WSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGdyYXBoaWMuc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICog6K6h566X6KKr54K46aOe5pe255qE57q/5oCn6YCf5bqmXG4gICAgICogQHBhcmFtIEJvbWJQb3Mg54iG54K45L2N572uXG4gICAgICogQHBhcmFtIEtub2NrUG9zIOiiq+eCuOS9jee9rlxuICAgICAqIEBwYXJhbSBtYXNzIOiiq+eCuOiKgueCuei0qOmHj1xuICAgICAqIEBwYXJhbSBwb3dlciDmjIflrprniIbngrjljYrlvoRcbiAgICAgKiBAcGFyYW0gYm9vbV9wb3dlcl90aW1lIOeIhueCuOWogeWKm1xuICAgICAqIEByZXR1cm4g6KKr54K455qE57q/5oCn6YCf5bqm5Y+Y5YyWXG4gICAgICovXG4gICAgcHVibGljIHN0YXRpYyBjYWxjQm9tYkxpbmVhclYoQm9tYlBvczogY2MuVmVjMiwgS25vY2tQb3M6IGNjLlZlYzIsIG1hc3M6IG51bWJlciwgcG93ZXIgPSBudWxsLCBib29tX3Bvd2VyX3RpbWUgPSBjYy52MigxLCAxLCkpOiBjYy5WZWMyIHtcbiAgICAgICAgbGV0IGRpc3RhbmNlID0gdGhpcy5jYWxjVG93UG9pbnREaXN0YW5jZShCb21iUG9zLCBLbm9ja1Bvcyk7XG4gICAgICAgIC8v54iG54K45Y2K5b6EXG4gICAgICAgIGlmIChkaXN0YW5jZSA+PSBwb3dlcikge1xuICAgICAgICAgICAgcmV0dXJuIGNjLnYyKDAsIDApO1xuICAgICAgICB9XG4gICAgICAgIC8v5oyJ6Led56a76K6h566X6YCf5bqmXG4gICAgICAgIGxldCBwID0gMSAtIGRpc3RhbmNlIC8gcG93ZXI7XG4gICAgICAgIGxldCB4ID0gS25vY2tQb3MueCAtIEJvbWJQb3MueDtcbiAgICAgICAgbGV0IHkgPSBLbm9ja1Bvcy55IC0gQm9tYlBvcy55O1xuICAgICAgICBsZXQgYWJzWCA9IGJvb21fcG93ZXJfdGltZS54ICogeCAqIHA7XG4gICAgICAgIGxldCBhYnNZID0gYm9vbV9wb3dlcl90aW1lLnkgKiB5ICogcDtcbiAgICAgICAgYWJzWCAvPSBNYXRoLnNxcnQobWFzcyk7XG4gICAgICAgIGFic1kgLz0gTWF0aC5zcXJ0KG1hc3MpO1xuICAgICAgICAvL1xuICAgICAgICByZXR1cm4gY2MudjIoYWJzWCwgYWJzWSk7XG4gICAgfVxuXG4gICAgLy/mraTmlrnms5XlpJrkvZnlhpnkuoYgY2MuVmVjMiDmnInmj5DkvpvorqHnrpdcbiAgICBwdWJsaWMgc3RhdGljIGNhbGNUb3dQb2ludERpc3RhbmNlKHAxOiBjYy5WZWMyLCBwMjogY2MuVmVjMik6IG51bWJlciB7XG4gICAgICAgIGxldCBkeCA9IE1hdGguYWJzKHAyLnggLSBwMS54KTtcbiAgICAgICAgbGV0IGR5ID0gTWF0aC5hYnMocDIueSAtIHAxLnkpO1xuICAgICAgICBsZXQgZHogPSBNYXRoLnNxcnQoTWF0aC5wb3coZHgsIDIpICsgTWF0aC5wb3coZHksIDIpKTtcblxuICAgICAgICByZXR1cm4gZHo7XG4gICAgfVxuXG4gICAgLy/lvKfluqbovazop5LluqZcbiAgICBwdWJsaWMgc3RhdGljIHJhZGlhblRvQW5nbGUocmFkaWFuOiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICByZXR1cm4gcmFkaWFuICogMTgwIC8gTWF0aC5QSTtcbiAgICB9XG5cbiAgICAvL+inkuW6pui9rOW8p+W6plxuICAgIHB1YmxpYyBzdGF0aWMgYW5nbGVUb3JEaWFuKGFuZ2xlOiBudW1iZXIpOiBudW1iZXIge1xuICAgICAgICByZXR1cm4gYW5nbGUgKiBNYXRoLlBJIC8gMTgwO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBmdW5jdGlvbiDnorDmkp7ov4fnqIvkuK3kv67mlLnnorDmkp7niankvY3nva5cbiAgICAgKiBAcGFyYW0ge2NjLkNvbXBvbmVudH0g6IqC54K55omA5Zyo57uE5Lu25oiW54i257uE5Lu2XG4gICAgICogQHBhcmFtIHtjYy5Ob2RlfSBub2RlXG4gICAgICogQHBhcmFtIHtjYy5WZWMyfSBwb3NcbiAgICAgKi9cbiAgICBwdWJsaWMgc3RhdGljIGNoZWF0Q29sbGlkZXJQb3MoY29tcG9uZW50LCBub2RlLCBwb3MpIHtcbiAgICAgICAgbGV0IFBIWSA9IGNjLmRpcmVjdG9yLmdldFBoeXNpY3NNYW5hZ2VyKCk7XG4gICAgICAgIGlmICghUEhZLmVuYWJsZWQpIHtcbiAgICAgICAgICAgIGNvbnNvbGUud2FybignIzE1MSDorablkYog6Z2e54mp55CG5byV5pOO5r+A5rS754q25oCB5LiL5LiN5bu66K6u5q2k5pa55rOVJyk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgUEhZLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgICAgLy/niannkIblvJXmk47nur/nqIvkuK3vvIzkuI3og73nm7TmjqXkv67mlLnkvY3nva7vvIzpobvmmoLml7blkI7kuIvkuIDnp5Lkv67mlLlcbiAgICAgICAgbm9kZV9jb21wb25lbnQubmV4dFRpY2tSdW4oY29tcG9uZW50LCAoKSA9PiB7XG4gICAgICAgICAgICBub2RlLnNldFBvc2l0aW9uKHBvcyk7XG4gICAgICAgICAgICBQSFkuZW5hYmxlZCA9IHRydWU7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxuZXhwb3J0IGRlZmF1bHQgcGh5c2ljc190b29sOyJdfQ==