import { QuackBehavior } from "../interfaces/QuackBehavior";

export class Suack implements QuackBehavior {
    quack(): void {
        console.log("Suack! Suack!!")
    }
}
