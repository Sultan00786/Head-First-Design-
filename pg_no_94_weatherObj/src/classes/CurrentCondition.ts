import { DisplayElement } from "../interfaces/DisplayElement";
import { ObserverDataObject } from "./ObserverDataObj";

export class CurrentCondition extends ObserverDataObject {
  display(): void {
    console.log(`
         Current Condition -->
            temp: ${this.temprature}    
            pres: ${this.pressure}    
            humd: ${this.humidity}    
        `);
  }
}
