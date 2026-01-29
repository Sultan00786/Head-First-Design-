import { QuackBehavior } from "../interfaces/QuackBehavior";

export class Silence implements QuackBehavior {
  quack(): void {
    console.log("...");
  }
}
