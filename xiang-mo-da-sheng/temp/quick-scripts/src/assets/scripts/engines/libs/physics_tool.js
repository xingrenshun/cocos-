"use strict";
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