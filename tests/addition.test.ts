import { describe, it, expect } from "vitest";
import { addData } from "../src/addition";
import type { IData } from "../src/sample.types";

describe("addData function", () => {

  it("should add two IData objects correctly", () => {
    const data1: IData = { name: "A", value: 10 };
    const data2: IData = { name: "B", value: 20 };

    const result = addData(data1, data2);

    expect(result).toEqual({
      name: "A + B",
      value: 30
    });
  });

});