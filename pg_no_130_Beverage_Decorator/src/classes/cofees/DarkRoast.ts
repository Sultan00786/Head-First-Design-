import { Beverage } from "../Beverage";

export class DarkRoat extends Beverage {
  constructor() {
    super();
    this.description = "DarkRoat";
  }
  public cost(): number {
    return 0.99;
  }
}
