import { Observer } from "../interfaces/Observer";
import { Subject } from "../interfaces/Subject";

export class WeatherObject implements Subject {
  protected temprature!: number;
  protected pressure!: number;
  protected humidity!: number;
  protected observerArray: Observer[] = [];

  constructor(temprature: number, pressure: number, humidity: number) {
    this.setMeasurement(temprature, pressure, humidity);
  }

  public registorObserver(observer: Observer): void {
    this.observerArray.push(observer);
  }

  public removeObserver(observer: Observer): void {
    this.observerArray = this.observerArray.filter((obs) => obs != observer);
  }

  public notifyObservere(): void {
    this.observerArray.forEach((obs) => {
      obs.updateObserver(this.temprature, this.pressure, this.humidity);
    });
  }

  public setMeasurement(
    temprature: number,
    pressure: number,
    humidity: number
  ): void {
    this.temprature = temprature;
    this.pressure = pressure;
    this.humidity = humidity;
    this.notifyObservere();
  }
}
