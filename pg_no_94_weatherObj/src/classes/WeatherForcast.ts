import { ObserverDataObject } from "./ObserverDataObj";

export class WeatherForcast extends ObserverDataObject {
  display(): void {
    let forecast = "Stable weather";

    if (this.pressure > 1015) {
      forecast = "Improving weather (Sunny)";
    } else if (this.pressure < 1000) {
      forecast = "Rainy / Storm expected";
    }

    console.log(`
        Weather Forecast -->
        forecast: ${forecast}
        pressure: ${this.pressure}
    `);
  }
}
