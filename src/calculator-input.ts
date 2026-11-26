import { CalculationError, evaluate, MAX_EXPRESSION_LENGTH, type AngleUnit, type ErrorCode, type FunctionName } from "./calculator";

export interface Calculation {
	readonly expression: string;
	readonly result?: number;
	readonly error?: ErrorCode;
}

export const emptyCalculation: Calculation = { expression: "" };
const endsValue = /(?:[\d.%)]|pi|e)$/;
const endsNonNumber = /(?:[)%]|pi|e)$/;
const binary = /^[+*/^-]$/;
const operandNumber = /(?:\d+(?:\.\d*)?|\.\d+)$/;

function openGroups(expression: string) {
	return (expression.match(/\(/g)?.length ?? 0) - (expression.match(/\)/g)?.length ?? 0);
}

function finishGroups(expression: string) {
	return expression + ")".repeat(Math.max(0, openGroups(expression)));
}

function calculate(expression: string, angle: AngleUnit): Calculation {
	if (!expression) return emptyCalculation;
	const complete = finishGroups(expression);
	try {
		return { expression: complete, result: evaluate(complete, angle) };
	} catch (error) {
		if (error instanceof CalculationError) return { expression, error: error.code };
		throw error;
	}
}

function appendOperator(expression: string, key: string) {
	if (endsValue.test(expression)) return expression + key;
	if (key === "-" && expression !== "-" && !/[+*/^-]-$/.test(expression)) return expression + key;
	const prefix = expression.replace(/[+*/^-]+$/, "");
	return endsValue.test(prefix) ? prefix + key : expression;
}

function appendValue(expression: string, key: string) {
	if (key === ")") return openGroups(expression) > 0 && endsValue.test(expression) ? expression + key : expression;
	if (key === ".") {
		if (endsNonNumber.test(expression)) return expression + "*0.";
		const currentNumber = expression.match(operandNumber)?.[0];
		return currentNumber?.includes(".") ? expression : expression + (currentNumber ? "." : "0.");
	}
	const constantOrGroup = key === "pi" || key === "e" || key === "(";
	const separator = (constantOrGroup ? endsValue : endsNonNumber).test(expression) ? "*" : "";
	return expression + separator + key;
}

export function enter(previous: Calculation, key: string, angle: AngleUnit): Calculation {
	const { expression } = previous;
	const result = previous.result?.toString();
	if (key === "clear") return emptyCalculation;
	if (key === "backspace") {
		return { expression: expression.replace(/(?:[a-z][a-z0-9]*\(|pi|.)$/, "") };
	}
	if (key === "=") return result === undefined ? calculate(expression, angle) : previous;
	if (key === "square") {
		const operand = result ?? expression;
		return endsValue.test(operand) ? calculate(`(${finishGroups(operand)})^2`, angle) : previous;
	}
	if (key.endsWith("(") && key !== "(") {
		const name = key.slice(0, -1) as FunctionName;
		if (result !== undefined || endsValue.test(expression)) {
			return calculate(`${name}(${finishGroups(result ?? expression)})`, angle);
		}
		return expression.length + key.length <= MAX_EXPRESSION_LENGTH ? { expression: expression + key } : previous;
	}

	const continues = binary.test(key) || key === "%";
	const base = result === undefined ? expression : continues ? result : "";
	const start = key === "^" && result?.startsWith("-") ? `(${base})` : base;
	const next = binary.test(key) ? appendOperator(start, key) :
		key === "%" ? (endsValue.test(start) ? start + key : start) : appendValue(start, key);
	return next.length <= MAX_EXPRESSION_LENGTH ? { expression: next } : previous;
}
