import { Beverage } from "../Beverage";

export class DarkRoat extends Beverage {
  constructor() {
    super();
    this.description = "Espresso";
  }
  public cost(): number {
    return 1.99;
  }
}
