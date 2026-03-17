//* Problem 1
export const capitalizeText = (...args) => {
  if (args.length !== 1) {
    throw new Error("accepts only one parameter");
  }

  const input = args[0];

  if (typeof input !== "string") {
    throw new TypeError("parameter should be string");
  }

  return input.toUpperCase();
};

//* Problem 2
export const createArray = (number) => {
    return Array.from(Array(number).keys());
};

//* Problem 3
export let obj = { id: 1 };
export let obj1 = { x: obj };
export let obj2 = { x: obj };

//* Problem 4
export function CheckPositivity(x) {
    return x > 0;
}

//* Problem 5
export function MathUtils() { }

MathUtils.prototype.sum = function (number1, number2) {
    if (arguments.length !== 2) {
        throw new Error("must pass 2 params");
    }
    if (typeof number1 !== "number" || typeof number2 !== "number") {
        throw new TypeError("params must be numbers");
    }
    return number1 + number2;
};

MathUtils.sub = function (number1, number2) {
    if (arguments.length !== 2) {
        throw new Error("must pass 2 params");
    }
    if (typeof number1 !== "number" || typeof number2 !== "number") {
        throw new TypeError("params must be numbers");
    }
    return number1 - number2;
};

//* Problem 6
export function Mult(x) {
    if (x <= 0) {
        throw new Error("x must be greater than 0");
    }
    return x * 2;
}

//* Problem 7
export let obj3 = { a: { b: [{ x: 1 }] } };