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
exports.MacDuck = void 0;
var duck_1 = require("./duck");
var FlyWithWings_1 = require("./FlyWithWings");
var Quack_1 = require("./Quack");
var MacDuck = /** @class */ (function (_super) {
    __extends(MacDuck, _super);
    function MacDuck() {
        var _this = _super.call(this) || this;
        _this.quackBehavior = new Quack_1.Quack();
        _this.flyBehavior = new FlyWithWings_1.FlyWithWins();
        return _this;
    }
    return MacDuck;
}(duck_1.Duck));
exports.MacDuck = MacDuck;
