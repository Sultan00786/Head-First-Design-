import { Beverage } from "../Beverage";
import { CondimentDecorator } from "./CondimentsDecorator";

export class Soy extends CondimentDecorator {
  constructor(beverage: Beverage) {
    super();
    this.beverage = beverage;
    this.description = beverage.getDescription() + ", Soy";
  }
  public cost(): number {
    return 0.15 + this.beverage.cost();
  }
}
