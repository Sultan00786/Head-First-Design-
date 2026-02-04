import { Beverage } from "../Beverage";
import { CondimentDecorator } from "./CondimentsDecorator";

export class Mocha extends CondimentDecorator {
  constructor(beverage: Beverage) {
    super();
    this.beverage = beverage;
    this.description = beverage.getDescription() + ", Mocha";
  }
  public cost(): number {
    return 0.2 + this.beverage.cost();
  }
}
