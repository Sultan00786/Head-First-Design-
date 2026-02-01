import { Duck } from "./Duck";
import { FlyNoWay } from "./FlyNoWay";
import { Suack } from "./Suack";
export class RubberDuck extends Duck {
  constructor() {
    super();
    this.quackBehavior = new Suack();
    this.flyBehavior = new FlyNoWay();
  }
}
