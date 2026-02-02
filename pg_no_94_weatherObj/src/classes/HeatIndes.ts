import { ObserverDataObject } from "./ObserverDataObj";

export class HeatIndex extends ObserverDataObject {
  private calculateHeatIndex(): number {
    return this.temprature + 0.33 * this.humidity - 0.7;
  }

  display(): void {
    const heatIndex = this.calculateHeatIndex().toFixed(2);

    console.log(`
           Heat Index -->
              heatIndex: ${heatIndex}
              temp: ${this.temprature}
              humd: ${this.humidity}
          `);
  }
}
