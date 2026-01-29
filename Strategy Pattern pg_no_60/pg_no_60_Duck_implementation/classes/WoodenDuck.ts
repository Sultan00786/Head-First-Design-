import { Duck } from "./duck";
import { FlyNoWay } from "./FlyNoWay";
import { Silence } from "./Silence";

export class WoodenDuck extends Duck {
  constructor() {
    super();
    this.quackBehavior = new Silence();
    this.flyBehavior = new FlyNoWay();
  }
}
