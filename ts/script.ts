const a = document.getElementById("num1") as HTMLInputElement;
const b = document.getElementById("num2") as HTMLInputElement;
const result = document.getElementById("result") as HTMLSpanElement;

function add(a: number, b: number): number {
	return a + b;
}

function subtract(a: number, b: number): number {
	return a - b;
}

function multiply(a: number, b: number): number {
	return a * b;
}

function divide(a: number, b: number): number | string {
	if (b === 0) {
		return "Error: Division by zero";
	} else {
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

(window as any).handleAdd = handleAdd;
(window as any).handleSubtract = handleSubtract;
(window as any).handleMultiply = handleMultiply;
(window as any).handleDivide = handleDivide;
