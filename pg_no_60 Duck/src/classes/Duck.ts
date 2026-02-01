import { FlyBehavior } from "../interfaces/FlyBehavior";
import { QuackBehavior } from "../interfaces/QuackBehavior";
export class Duck {
  protected flyBehavior!: FlyBehavior;
  protected quackBehavior!: QuackBehavior;

  public performFly(): void {
    this.flyBehavior.fly();
  }
  public performQuack(): void {
    this.quackBehavior.quack();
  }
  public swim(): void {}
  public display(): void {}
}
