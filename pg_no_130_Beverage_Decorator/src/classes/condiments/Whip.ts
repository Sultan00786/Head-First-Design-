import { Beverage } from "../Beverage";
import { CondimentDecorator } from "./CondimentsDecorator";

export class Whip extends CondimentDecorator {
  constructor(beverage: Beverage) {
    super();
    this.beverage = beverage;
    this.description = beverage.getDescription() + ", Whip";
  }
  public cost(): number {
    return 0.1 + this.beverage.cost();
  }
}
