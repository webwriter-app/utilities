export type AngleUnit = "deg" | "rad";
export type ErrorCode = "syntax" | "division" | "domain" | "range";

export class CalculationError extends Error {
	constructor(readonly code: ErrorCode) {
		super(code);
	}
}

const tokenPattern = /\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z][a-z0-9]*|[+*/^%()-])/iy;
const functions = {
	sqrt: Math.sqrt,
	abs: Math.abs,
	inv: (value: number) => divide(1, value),
	sin: (value: number, unit: AngleUnit) => trig(Math.sin, value, unit),
	cos: (value: number, unit: AngleUnit) => trig(Math.cos, value, unit),
	tan: (value: number, unit: AngleUnit) => {
		const angle = radians(value, unit);
		if (Math.abs(Math.cos(angle)) < 1e-15) throw new CalculationError("domain");
		return trig(Math.tan, value, unit);
	},
	log: Math.log10,
	ln: Math.log,
	exp: Math.exp,
	pow10: (value: number) => 10 ** value,
} satisfies Record<string, (value: number, unit: AngleUnit) => number>;

export type FunctionName = keyof typeof functions;
export const MAX_EXPRESSION_LENGTH = 256;

function radians(value: number, unit: AngleUnit) {
	return unit === "deg" ? (value % 360) * (Math.PI / 180) : value;
}

function trig(fn: (radians: number) => number, value: number, unit: AngleUnit) {
	const result = fn(radians(value, unit));
	return unit === "deg" && value % 90 === 0 ? Math.round(result) : result;
}

function checked(value: number) {
	if (Number.isNaN(value)) throw new CalculationError("domain");
	if (!Number.isFinite(value)) throw new CalculationError("range");
	return value;
}

function divide(numerator: number, denominator: number) {
	if (denominator === 0) throw new CalculationError("division");
	return numerator / denominator;
}

function tokenize(expression: string) {
	if (expression.length > MAX_EXPRESSION_LENGTH) throw new CalculationError("range");
	const tokens: string[] = [];
	const source = expression.trim();
	tokenPattern.lastIndex = 0;
	while (tokenPattern.lastIndex < source.length) {
		const match = tokenPattern.exec(source);
		if (!match) throw new CalculationError("syntax");
		tokens.push(match[1].toLowerCase());
	}
	return tokens;
}

class Parser {
	private index = 0;

	constructor(private readonly tokens: string[], private readonly unit: AngleUnit) {}

	parse() {
		const result = this.sum();
		if (this.index !== this.tokens.length) throw new CalculationError("syntax");
		return result;
	}

	private consume(token: string) {
		if (this.tokens[this.index] !== token) return false;
		this.index += 1;
		return true;
	}

	private sum() {
		let value = this.product();
		while (true) {
			if (this.consume("+")) value = checked(value + this.product());
			else if (this.consume("-")) value = checked(value - this.product());
			else return value;
		}
	}

	private product() {
		let value = this.unary();
		while (true) {
			if (this.consume("*")) value = checked(value * this.unary());
			else if (this.consume("/")) value = checked(divide(value, this.unary()));
			else return value;
		}
	}

	private unary(): number {
		if (this.consume("+")) return this.unary();
		if (this.consume("-")) return -this.unary();
		const value = this.percent();
		return this.consume("^") ? checked(value ** this.unary()) : value;
	}

	private percent() {
		let value = this.atom();
		while (this.consume("%")) value /= 100;
		return value;
	}

	private group() {
		const value = this.sum();
		if (!this.consume(")")) throw new CalculationError("syntax");
		return value;
	}

	private atom(): number {
		if (this.consume("(")) return this.group();
		const token = this.tokens[this.index++];
		if (token === "pi") return Math.PI;
		if (token === "e") return Math.E;
		if (token && /^[.\d]/.test(token)) return checked(Number(token));
		if (token && Object.hasOwn(functions, token) && this.consume("(")) {
			const fn: (value: number, unit: AngleUnit) => number = functions[token as FunctionName];
			const value = this.group();
			if ((token === "ln" || token === "log") && value <= 0) throw new CalculationError("domain");
			return checked(fn(value, this.unit));
		}
		throw new CalculationError("syntax");
	}
}

export function evaluate(expression: string, unit: AngleUnit = "deg") {
	return new Parser(tokenize(expression), unit).parse();
}

export function formatResult(value: number) {
	const rounded = Number(value.toPrecision(10));
	const magnitude = Math.abs(rounded);
	if (magnitude >= 1e10 || (magnitude > 0 && magnitude < 1e-4)) {
		const [mantissa, exponent] = value.toExponential(8).split("e");
		return `${Number(mantissa)}e${exponent}`;
	}
	return rounded.toString();
}
