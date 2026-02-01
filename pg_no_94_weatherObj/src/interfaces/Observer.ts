export interface Observer {
  updateObserver(temprature: number, pressure: number, humidity: number): void;
}
