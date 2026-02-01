import { Duck } from "./Duck";
import { FlyWithWins } from "./FlyWithWings";
import { Quack } from "./Quack";

export class MacDuck extends Duck {
  constructor() {
    super();
    this.quackBehavior = new Quack();
    this.flyBehavior = new FlyWithWins();
  }
}
