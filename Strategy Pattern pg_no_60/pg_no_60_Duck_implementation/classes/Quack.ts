import { QuackBehavior } from "../interfaces/QuackBehavior";

export class Quack implements QuackBehavior {
  quack(): void {
    console.log("Quack! Quack!1");
  }
}
