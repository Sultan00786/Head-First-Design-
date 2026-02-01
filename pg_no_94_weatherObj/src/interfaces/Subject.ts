import { Observer } from "./Observer";
export interface Subject {
  registorObserver(observer: Observer): void;
  removeObserver(observer: Observer): void;
  notifyObservere(): void;
  setMeasurement(temprature: number, pressure: number, humidity: number): void;
}
