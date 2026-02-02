import { ObserverDataObject } from "./ObserverDataObj";

export class WeatherStatus extends ObserverDataObject {
  display(): void {
    let status = "Normal";

    if (this.temprature > 30 && this.humidity > 70) {
      status = "Hot & Humid";
    } else if (this.temprature < 15) {
      status = "Cold";
    }

    console.log(`
      Weather Status -->
        status: ${status}
        temp: ${this.temprature}
        humd: ${this.humidity}
    `);
  }
}
