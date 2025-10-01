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
	} else {
		return a / b;
	}
}

function handleAdd() {
	const res = add(a.value, b.value);
	result.textContent = res.toString();
}

function handleSubtract() {
	const res = subtract(a.value, b.value);
	result.textContent = res.toString();
}

function handleMultiply() {
	const res = multiply(a.value, b.value);
	result.textContent = res.toString();
}

function handleDivide() {
	const res = divide(a.value, b.value);
	result.textContent = res.toString();
}
