"use strict";
const a = document.getElementById("num1");
const b = document.getElementById("num2");
const result = document.getElementById("result");
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero";
    }
    else {
        return a / b;
    }
}
function handleAdd() {
    const val1 = Number(a.value) || 0;
    const val2 = Number(b.value) || 0;
    const res = add(val1, val2);
    result.textContent = res.toString();
}
function handleSubtract() {
    const val1 = Number(a.value) || 0;
    const val2 = Number(b.value) || 0;
    const res = subtract(val1, val2);
    result.textContent = res.toString();
}
function handleMultiply() {
    const val1 = Number(a.value) || 0;
    const val2 = Number(b.value) || 0;
    const res = multiply(val1, val2);
    result.textContent = res.toString();
}
function handleDivide() {
    const val1 = Number(a.value) || 0;
    const val2 = Number(b.value) || 0;
    const res = divide(val1, val2);
    result.textContent = typeof res === "number" ? res.toString() : res;
}
window.handleAdd = handleAdd;
window.handleSubtract = handleSubtract;
window.handleMultiply = handleMultiply;
window.handleDivide = handleDivide;
