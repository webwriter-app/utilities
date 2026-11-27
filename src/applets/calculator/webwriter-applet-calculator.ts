import { LitElementWw } from "@webwriter/lit";
import { Settings } from "@webwriter/lit/settings";
import SlButton from "@shoelace-style/shoelace/dist/components/button/button.component.js";
import SlButtonGroup from "@shoelace-style/shoelace/dist/components/button-group/button-group.component.js";
import SlIcon from "@shoelace-style/shoelace/dist/components/icon/icon.component.js";
import SlSpinner from "@shoelace-style/shoelace/dist/components/spinner/spinner.component.js";
import SlInput from "@shoelace-style/shoelace/dist/components/input/input.component.js";
import SlSelect from "@shoelace-style/shoelace/dist/components/select/select.component.js";
import SlOption from "@shoelace-style/shoelace/dist/components/option/option.component.js";
import SlTag from "@shoelace-style/shoelace/dist/components/tag/tag.component.js";
import "@shoelace-style/shoelace/dist/themes/light.css";
import { css, html, nothing, type PropertyValues } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { emptyCalculation, enter, type Calculation } from "./calculator-input";
import { formatResult, type AngleUnit } from "./calculator";
import { fieldLabel, fields } from "../../shared/fields";
import { convert, quantities, unitNames, type Quantity } from "./units";
import { appletFrame } from "../../shared/applet-frame";

const levels = [
	{ value: "basic", label: { _: "Basic", de: "Grundrechenarten", "de-DE": "Grundrechenarten" } },
	{ value: "extended", label: { _: "Extended", de: "Erweitert", "de-DE": "Erweitert" } },
	{ value: "scientific", label: { _: "Scientific", de: "Wissenschaftlich", "de-DE": "Wissenschaftlich" } },
] as const;

const words = {
	de: {
		calculator: "Taschenrechner", clear: "Alles löschen", backspace: "Letztes Zeichen löschen", equals: "Berechnen",
		percent: "Prozent", divide: "Geteilt", multiply: "Mal", minus: "Minus", plus: "Plus", decimal: "Dezimalkomma",
		open: "Klammer auf", close: "Klammer zu", square: "Quadrieren", root: "Quadratwurzel", power: "Potenz",
		reciprocal: "Kehrwert", absolute: "Betrag", ten: "Zehnerpotenz",
		degrees: "Grad. Zum Bogenmaß wechseln", radians: "Bogenmaß. Zu Grad wechseln",
		syntax: "Eingabe prüfen", division: "Division durch null", domain: "Nicht definiert", range: "Zahl außerhalb des Wertebereichs",
	},
	en: {
		calculator: "Calculator", clear: "Clear all", backspace: "Delete last character", equals: "Calculate",
		percent: "Percent", divide: "Divide", multiply: "Multiply", minus: "Minus", plus: "Plus", decimal: "Decimal point",
		open: "Open parenthesis", close: "Close parenthesis", square: "Square", root: "Square root", power: "Power",
		reciprocal: "Reciprocal", absolute: "Absolute value", ten: "Power of ten",
		degrees: "Degrees. Switch to radians", radians: "Radians. Switch to degrees",
		syntax: "Check the expression", division: "Division by zero", domain: "Undefined", range: "Number outside the supported range",
	},
} as const;

type Message = keyof typeof words.en;

type Button = {
	key: string;
	face?: string;
	icon?: string;
	label?: Message;
	tone?: "operator" | "utility" | "function" | "equals";
};

const backspaceIcon = "data:image/svg+xml," + encodeURIComponent(
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' +
	'<path d="M6.2 3h7.3A1.5 1.5 0 0 1 15 4.5v7a1.5 1.5 0 0 1-1.5 1.5H6.2L1 8z"/><path d="m7.5 6 4 4m0-4-4 4"/></svg>'
);

const mainKeys: Button[] = [
	{ key: "clear", face: "AC", label: "clear", tone: "utility" },
	{ key: "backspace", icon: backspaceIcon, label: "backspace", tone: "utility" },
	{ key: "%", label: "percent", tone: "utility" },
	{ key: "/", face: "÷", label: "divide", tone: "operator" },
	{ key: "7" }, { key: "8" }, { key: "9" }, { key: "*", face: "×", label: "multiply", tone: "operator" },
	{ key: "4" }, { key: "5" }, { key: "6" }, { key: "-", face: "−", label: "minus", tone: "operator" },
	{ key: "1" }, { key: "2" }, { key: "3" }, { key: "+", label: "plus", tone: "operator" },
	{ key: "0" }, { key: ".", label: "decimal" }, { key: "=", label: "equals", tone: "equals" },
];

const extendedKeys: Button[] = [
	{ key: "(", label: "open" }, { key: ")", label: "close" },
	{ key: "square", face: "x²", label: "square" }, { key: "sqrt(", face: "√", label: "root" },
	{ key: "pi", face: "π" }, { key: "^", face: "xʸ", label: "power" },
	{ key: "inv(", face: "1/x", label: "reciprocal" }, { key: "abs(", face: "|x|", label: "absolute" },
];

const scientificKeys: Button[] = [
	{ key: "sin(", face: "sin" }, { key: "cos(", face: "cos" }, { key: "tan(", face: "tan" }, { key: "e" },
	{ key: "log(", face: "log" }, { key: "ln(", face: "ln" }, { key: "exp(", face: "eˣ" }, { key: "pow10(", face: "10ˣ", label: "ten" },
];

const keyboardKeys: Record<string, string> = {
	Enter: "=", Escape: "clear", Delete: "clear", Backspace: "backspace", ",": ".", "−": "-", "×": "*", "÷": "/", "π": "pi",
};

const displayTokens: Record<string, string> = { pi: "π", sqrt: "√", pow10: "10^", inv: "1÷", "*": "×", "/": "÷", "-": "−" };

/** A compact calculator whose teacher-selected level is stored with the document. */
@customElement("webwriter-applet-calculator")
export class WebwriterAppletCalculator extends Settings(LitElementWw, {
	/** The operations available to readers. */
	level: {
		type: "select",
		default: "basic",
		label: { _: "Calculator level", de: "Schwierigkeitsstufe", "de-DE": "Schwierigkeitsstufe" },
		options: [...levels],
	},
}) {
	static scopedElements = {
		"sl-button": SlButton, "sl-button-group": SlButtonGroup, "sl-icon": SlIcon, "sl-spinner": SlSpinner,
		"sl-input": SlInput, "sl-select": SlSelect, "sl-option": SlOption, "sl-tag": SlTag,
	};

	static styles = [appletFrame, fields, css`
		:host {
			inline-size: 13rem;
			block-size: 21.5rem;
			resize: none;
			min-inline-size: min(10rem, 100%);
			min-block-size: 10rem;
		}

		.applet { flex: 1; min-inline-size: 0; display: flex; flex-direction: column; }
		.mode { align-self: start; margin: 4px 5px 0; }
		.converter { padding: 5px; display: grid; align-content: start; gap: 4px; }
		.unit-pair { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 4px; align-items: end; }
		.conversion-result {
			box-sizing: border-box; min-width: 0; padding: 3px 5px; border-radius: 4px;
			background: #fff; border: 1px solid var(--applet-border);
			font: .825rem/1.3 ui-monospace, monospace; overflow-wrap: anywhere;
		}

		.calculator {
			box-sizing: border-box;
			min-inline-size: 0;
			flex: 1;
			display: grid;
			grid-template-rows: auto 1fr;
			gap: 4px;
			padding: 5px 5px 7px;
		}

		.calculator:focus-visible {
			outline: 2px solid var(--applet-accent);
			outline-offset: -2px;
			border-radius: inherit;
		}

		.display {
			position: sticky;
			top: 0;
			z-index: 1;
			min-inline-size: 0;
			min-block-size: 44px;
			padding: 3px 5px;
			border: 1px solid var(--applet-border);
			border-radius: 5px;
			background: #fff;
			box-shadow: inset 0 1px 2px #202e3d0d;
			font: .875rem/1.25 ui-monospace, monospace;
			text-align: right;
		}

		.display-top {
			min-block-size: 1rem;
			display: flex;
			align-items: center;
			gap: 5px;
			font-size: .7rem;
			color: #526170;
		}

		.tape { flex: 1; }
		.line {
			display: block;
			min-inline-size: 0;
			white-space: nowrap;
			overflow-x: auto;
			scrollbar-width: none;
		}
		.line::-webkit-scrollbar { display: none; }
		.answer { margin-block-start: 2px; min-block-size: 1.3em; }
		.scientific-number { white-space: nowrap; }
		.answer .scientific-number { font-size: .9em; }
		.scientific-number sup { font-size: .7em; line-height: 0; }
		.error { color: #aa2727; font: 600 .75rem/1.25 system-ui, sans-serif; white-space: normal; }

		.angle::part(base) {
			min-block-size: 19px;
			font: 600 .65rem/1 system-ui, sans-serif;
			color: #075881;
			border-color: #b2d9ef;
			background: #eef8fd;
		}
		.angle { --applet-button-padding: 5px; }

		.keys {
			min-inline-size: 0;
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
			grid-auto-rows: minmax(var(--sl-input-height-small), 1fr);
			gap: 3px;
		}

		.key { --applet-button-padding: 2px; min-inline-size: 0; min-block-size: 0; }
		.key::part(base) {
			inline-size: 100%;
			block-size: 100%;
			min-block-size: 0;
			align-items: center;
			justify-content: center;
			border-radius: 5px;
			box-shadow: 0 1px 2px #202e3d19;
			font-size: .8125rem;
			line-height: 1;
			font-weight: 600;
		}
		.key sl-icon { display: block; font-size: 1rem; }
		.key[data-key="0"] { grid-column: span 2; }
		.operator::part(base), .utility::part(base), .function::part(base) {
			background: #f4f8fa;
			color: #24445a;
		}
		.operator::part(base) { font-size: .9375rem; color: #08618f; }
		.function::part(base) { font-size: .75rem; }
		.key:not(.equals):hover::part(base) { background: #eaf4f9; border-color: #9bc8de; }
		.key:active::part(base) { box-shadow: inset 0 1px 2px #202e3d24; }
	`];

	@state() private accessor calculation: Calculation = emptyCalculation;
	@state() private accessor angle: AngleUnit = "deg";
	@state() private accessor mode: "calculate" | "convert" = "calculate";
	@state() private accessor quantity: Quantity = "length";
	@state() private accessor from = "cm";
	@state() private accessor to = "m";
	@state() private accessor amount = "";

	@query(".calculator") private accessor surface: HTMLElement | null = null;

	private get german() {
		return this.lang.toLowerCase().startsWith("de");
	}

	private get labels() {
		return this.german ? words.de : words.en;
	}

	private get keys() {
		const level = this.level;
		return [
			...(level === "basic" ? [] : extendedKeys),
			...(level === "scientific" ? scientificKeys : []),
			...mainKeys,
		];
	}

	protected override willUpdate(changed: PropertyValues) {
		super.willUpdate(changed);
		if (changed.has("level")) {
			this.calculation = emptyCalculation;
			this.angle = "deg";
		}
	}

	protected override updated(changed: PropertyValues) {
		super.updated(changed);
		for (const line of this.renderRoot.querySelectorAll(".line")) line.scrollLeft = line.scrollWidth;
	}

	private pretty(expression: string) {
		const display = expression.replace(/pi|sqrt|pow10|inv|[*\/-]/g, token => displayTokens[token]);
		return this.german ? display.replace(/\./g, ",") : display;
	}

	private renderNumber(formatted: string) {
		const [mantissa, exponent] = formatted.split("e");
		return exponent === undefined ? this.pretty(mantissa)
			: html`<span class="scientific-number">${this.pretty(mantissa)} × 10<sup>${this.pretty(String(Number(exponent)))}</sup></span>`;
	}

	private press(key: string, event?: MouseEvent) {
		this.calculation = enter(this.calculation, key, this.angle);
		if (event && event.detail > 0) this.surface?.focus({ preventScroll: true });
	}

	private keyDown(event: KeyboardEvent) {
		if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
		if (event.key === "Enter" && event.target !== this.surface) return;
		const key = keyboardKeys[event.key] ?? event.key;
		if (!this.keys.some(button => button.key === key)) return;
		event.preventDefault();
		event.stopPropagation();
		this.press(key);
	}

	private changeAngle(event: MouseEvent) {
		this.angle = this.angle === "deg" ? "rad" : "deg";
		if (this.calculation.result !== undefined) this.calculation = enter({ expression: this.calculation.expression }, "=", this.angle);
		if (event.detail > 0) this.surface?.focus({ preventScroll: true });
	}

	private renderKey(button: Button) {
		const face = button.face ?? (button.key === "." && this.german ? "," : button.key);
		const label = button.label ? this.labels[button.label] : face;
		const content = button.icon ? html`<sl-icon .src=${button.icon}></sl-icon>` : face;
		return html`<sl-button class="key ${button.tone ?? (button.key.length > 1 ? "function" : "")}" data-key=${button.key}
			type="button" size="small" variant=${button.tone === "equals" ? "primary" : "default"} title=${label}
			@click=${(event: MouseEvent) => this.press(button.key, event)}>
			${button.label ? html`<span aria-hidden="true">${content}</span><span class="sr-only">${label}</span>` : content}
		</sl-button>`;
	}


	private renderConverter() {
		const de = this.german;
		const quantityLabels = de ? ["Länge", "Fläche", "Volumen", "Masse", "Zeit", "Temperatur"]
			: ["Length", "Area", "Volume", "Mass", "Time", "Temperature"];
		const units = unitNames(this.quantity);
		const value = convert(this.amount, this.quantity, this.from, this.to);
		const options = repeat(units, unit => unit, unit => html`<sl-option value=${unit}>${unit}</sl-option>`);
		return html`<section class="converter" aria-label=${de ? "Einheitenumrechner" : "Unit converter"}>
			<sl-select size="small" hoist .value=${this.quantity} @sl-change=${(e: Event) => {
				this.quantity = (e.currentTarget as SlSelect).value as Quantity;
				[this.from, this.to] = unitNames(this.quantity);
			}}>
				${fieldLabel(de ? "Größe" : "Quantity")}
				${quantities.map((key, i) => html`<sl-option value=${key}>${quantityLabels[i]}</sl-option>`)}</sl-select>
			<sl-input size="small" inputmode="decimal" .value=${this.amount} @sl-input=${(e: Event) => {
				this.amount = (e.currentTarget as SlInput).value;
			}}>
				${fieldLabel(de ? "Wert" : "Value")}
			</sl-input>
			<div class="unit-pair">
				<sl-select size="small" hoist .value=${this.from}
					@sl-change=${(e: Event) => this.from = (e.currentTarget as SlSelect).value as string}>
					${fieldLabel(de ? "Von" : "From")}${options}</sl-select>
				<sl-button type="button" size="small" aria-label=${de ? "Einheiten tauschen" : "Swap units"}
					@click=${() => { [this.from, this.to] = [this.to, this.from]; }}>⇄</sl-button>
				<sl-select size="small" hoist .value=${this.to}
					@sl-change=${(e: Event) => this.to = (e.currentTarget as SlSelect).value as string}>
					${fieldLabel(de ? "Nach" : "To")}${options}</sl-select>
			</div>
			<output class="conversion-result" aria-live="polite">${value === undefined ? "—" : html`${this.renderNumber(formatResult(value))} ${this.to}`}</output>
			${value === undefined ? nothing : html`<sl-button type="button" size="small" @click=${() => {
				this.calculation = { expression: "", result: value };
				this.mode = "calculate";
				void this.updateComplete.then(() => this.surface?.focus({ preventScroll: true }));
			}}>${de ? "Im Rechner verwenden" : "Use in calculator"}</sl-button>`}
		</section>`;
	}

	protected override render() {
		const modeButton = (mode: "calculate" | "convert", label: string) => html`
			<sl-button type="button" size="small" variant=${this.mode === mode ? "primary" : "default"}
				aria-pressed=${this.mode === mode} @click=${() => { this.mode = mode; }}>${label}</sl-button>`;
		return html`<div class="applet" contenteditable="false" data-ww-capture-selection="false">
			<sl-button-group class="mode" label=${this.german ? "Modus" : "Mode"}>
				${modeButton("calculate", this.german ? "Rechnen" : "Calculate")}
				${modeButton("convert", this.german ? "Umrechnen" : "Convert")}
			</sl-button-group>
			${this.mode === "calculate" ? this.renderCalculator() : this.renderConverter()}
		</div>`;
	}

	private renderCalculator() {

		const { expression, result, error } = this.calculation;
		const earlier = error ? this.pretty(expression) : result === undefined || !expression ? "" : `${this.pretty(expression)} =`;
		const formatted = result === undefined ? undefined : formatResult(result);
		const shown = error ? this.labels[error] : this.pretty(formatted ?? (expression || "0"));
		const angleLabel = this.angle === "deg" ? this.labels.degrees : this.labels.radians;
		return html`
			<section class="calculator" tabindex="0" aria-label=${this.labels.calculator} lang=${this.german ? "de" : "en"}
				data-ww-capture-selection="false" @keydown=${this.keyDown}>
				<div class="display" dir="ltr">
					<div class="display-top">
						${this.level === "scientific" ? html`<sl-button class="angle" type="button" size="small" pill title=${angleLabel} @click=${this.changeAngle}>
							<span aria-hidden="true">${this.angle.toUpperCase()}</span><span class="sr-only">${angleLabel}</span>
						</sl-button>` : nothing}
						<span class="line tape" title=${earlier}>${earlier}</span>
					</div>
					<output class="line answer ${error ? "error" : ""}" aria-live="polite" title=${shown}>
						${formatted === undefined ? shown : this.renderNumber(formatted)}</output>
				</div>
				<div class="keys" dir="ltr">${this.keys.map(button => this.renderKey(button))}</div>
			</section>
		`;
	}
}
