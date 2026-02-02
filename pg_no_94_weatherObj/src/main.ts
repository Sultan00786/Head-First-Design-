import { CurrentCondition } from "./classes/CurrentCondition";
import { HeatIndex } from "./classes/HeatIndes";
import { WeatherForcast } from "./classes/WeatherForcast";
import { WeatherObject } from "./classes/WeatherObj";
import { WeatherStatus } from "./classes/WeatherStatus";

const weatherStatus = new WeatherStatus(new WeatherObject(10, 1000, 60));
weatherStatus.display();
const weathObj = weatherStatus.weatherObject;
const weatherForcast = new WeatherForcast(weathObj);
const heatIndes = new HeatIndex(weathObj);
const currentCondition = new CurrentCondition(weathObj);

weatherForcast.display();
heatIndes.display();
currentCondition.display();

weathObj.setMeasurement(40, 1000, 80);

weatherForcast.display();
heatIndes.display();
currentCondition.display();
