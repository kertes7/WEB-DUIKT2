"use strict";

export function greet(name = "Студент") {
  return `Привіт, ${name}!`;
}

export const add = function (a, b) {
  return a + b;
};

export const multiply = (a, b) => a * b;

export function sumAll(...numbers) {
  return numbers.reduce((accumulator, value) => accumulator + value, 0);
}

export function createSummary(title, details) {
  return {
    title,
    details,
    createdAt: new Date().toLocaleTimeString("uk-UA"),
  };
}
