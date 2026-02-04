import { Beverage } from "../Beverage";

export class DarkRoat extends Beverage {
  constructor() {
    super();
    this.description = "Decaf";
  }
  public cost(): number {
    return 1.05;
  }
}
