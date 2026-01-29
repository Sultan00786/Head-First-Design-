import { FlyBehavior } from "../interfaces/FlyBehavior";

export class FlyNoWay implements FlyBehavior {
  fly(): void {
    console.log("Unable to Fly :(");
  }
}
