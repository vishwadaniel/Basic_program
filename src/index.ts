import { addData } from "./addition";
import type { IData } from "./sample.types";

const data1: IData = { name: "A", value: 10 };
const data2: IData = { name: "B", value: 20 };

const result = addData(data1, data2);
console.log(result);