"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.WoodenDuck = void 0;
var duck_1 = require("./duck");
var FlyNoWay_1 = require("./FlyNoWay");
var Silence_1 = require("./Silence");
var WoodenDuck = /** @class */ (function (_super) {
    __extends(WoodenDuck, _super);
    function WoodenDuck() {
        var _this = _super.call(this) || this;
        _this.quackBehavior = new Silence_1.Silence();
        _this.flyBehavior = new FlyNoWay_1.FlyNoWay();
        return _this;
    }
    return WoodenDuck;
}(duck_1.Duck));
exports.WoodenDuck = WoodenDuck;
