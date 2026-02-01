import { FlyBehavior } from "../interfaces/FlyBehavior";

export class FlyWithWins implements FlyBehavior {
  fly(): void {
    console.log("Fly using wings!!!");
  }
}
