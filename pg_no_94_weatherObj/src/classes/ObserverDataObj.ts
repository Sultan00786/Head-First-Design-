import { DisplayElement } from "../interfaces/DisplayElement";
import { Observer } from "../interfaces/Observer";
import { WeatherObject } from "./WeatherObj";

export class ObserverDataObject implements Observer, DisplayElement {
  protected temprature!: number;
  protected pressure!: number;
  protected humidity!: number;
  public weatherObject!: WeatherObject;

  constructor(weatherObject: WeatherObject) {
    this.weatherObject = weatherObject;
    this.weatherObject.registorObserver(this);
    this.weatherObject.notifyObservere();
  }

  updateObserver(temprature: number, pressure: number, humidity: number): void {
    this.temprature = temprature;
    this.pressure = pressure;
    this.humidity = humidity;
  }

  display(): void {}
}
