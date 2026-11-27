// Linear units are relative to the SI base for their quantity. Temperature
// offsets are expressed in the source unit relative to absolute zero.
const units = {
	length: [
		["mm", .001], ["cm", .01], ["m", 1], ["km", 1000], ["in", .0254], ["ft", .3048], ["mi", 1609.344], ["pm", 1e-12], ["Å", 1e-10],
	],
	area: [["mm²", 1e-6], ["cm²", 1e-4], ["m²", 1], ["ha", 10000], ["km²", 1e6]],
	volume: [["µL", 1e-6], ["mL", .001], ["L", 1], ["cm³", .001], ["m³", 1000]],
	mass: [["mg", 1e-6], ["g", .001], ["kg", 1], ["t", 1000], ["lb", .45359237]],
	time: [["ms", .001], ["s", 1], ["min", 60], ["h", 3600], ["d", 86400]],
	temperature: [["°C", 1, -273.15], ["K", 1], ["°F", 5 / 9, -459.67]],
} as const;

export type Quantity = keyof typeof units;
export const quantities = Object.keys(units) as Quantity[];
export function unitNames(quantity: Quantity) {
	return units[quantity].map(([unit]) => unit);
}

export function convert(value: string, quantity: Quantity, from: string, to: string): number | undefined {
	const normalized = value.trim().replace(",", ".");
	if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized)) return;
	const source = units[quantity].find(([name]) => name === from);
	const target = units[quantity].find(([name]) => name === to);
	if (!source || !target) return;
	const input = Number(normalized);
	const [ , scale, offset = 0] = source;
	const [ , targetScale, targetOffset = 0] = target;
	const result = from === to ? input : (input - offset) * scale / targetScale + targetOffset;
	return Number.isFinite(result) ? result : undefined;
}
