"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addData = addData;
function addData(a, b) {
    const sumOfName = `${a.name} + ${b.name}`;
    const sumOfValue = a.value + b.value;
    return {
        name: sumOfName,
        value: sumOfValue
    };
}
