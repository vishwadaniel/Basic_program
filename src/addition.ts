
import { IData } from "./sample.types";

export function addData(a: IData, b: IData): IData {
    const sumOfName = `${a.name} + ${b.name}`;
    const sumOfValue = a.value + b.value;
  return {
    name: sumOfName,
    value: sumOfValue
  };
}