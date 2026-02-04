export class Beverage {
  protected description: string = "Unkown Beverage";

  public getDescription(): string {
    return this.description;
  }
  public cost(): number {
    return 0;
  }
}
