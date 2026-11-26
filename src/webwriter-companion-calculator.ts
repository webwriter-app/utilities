import { LitElementWw } from "@webwriter/lit";
import { Settings } from "@webwriter/lit/settings";
import SlButton from "@shoelace-style/shoelace/dist/components/button/button.component.js";
import SlIcon from "@shoelace-style/shoelace/dist/components/icon/icon.component.js";
import SlSpinner from "@shoelace-style/shoelace/dist/components/spinner/spinner.component.js";
import "@shoelace-style/shoelace/dist/themes/light.css";
import { css, html, nothing, type PropertyValues } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import { emptyCalculation, enter, type Calculation } from "./calculator-input";
import { formatResult, type AngleUnit } from "./calculator";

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
	label?: Message;
	tone?: "operator" | "utility" | "function" | "equals";
};

const mainKeys: Button[] = [
	{ key: "clear", face: "AC", label: "clear", tone: "utility" },
	{ key: "backspace", face: "⌫", label: "backspace", tone: "utility" },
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
@customElement("webwriter-companion-calculator")
export class WebwriterCompanionCalculator extends Settings(LitElementWw, {
	/** The operations available to readers. */
	level: {
		type: "select",
		default: "basic",
		label: { _: "Calculator level", de: "Schwierigkeitsstufe", "de-DE": "Schwierigkeitsstufe" },
		options: [...levels],
	},
}) {
	static scopedElements = { "sl-button": SlButton, "sl-icon": SlIcon, "sl-spinner": SlSpinner };

	static styles = css`
		:host {
			--calculator-border: var(--sl-color-neutral-300, #d6dae0);
			--calculator-accent: #087db6;
			--sl-color-primary-500: #2198d0;
			--sl-color-primary-600: var(--calculator-accent);
			--sl-color-primary-700: #076898;
			display: flex;
			box-sizing: border-box;
			inline-size: 236px;
			max-inline-size: 100%;
			min-inline-size: min(166px, 100%);
			min-block-size: 212px;
			resize: both;
			overflow: auto;
			scrollbar-width: thin;
			border: 1px solid var(--calculator-border);
			border-radius: 6px;
			box-shadow: 0 1px 4px #202e3d1c;
			background: #f8f9fa;
			color: var(--sl-color-neutral-900, #202835);
			font: 0.875rem/1.25 system-ui, sans-serif;
		}

		.calculator {
			box-sizing: border-box;
			min-inline-size: 0;
			flex: 1;
			display: grid;
			grid-template-rows: auto 1fr;
			gap: 7px;
			padding: 7px 7px 10px;
		}

		.calculator:focus-visible {
			outline: 2px solid var(--calculator-accent);
			outline-offset: -2px;
			border-radius: inherit;
		}

		.display {
			position: sticky;
			top: 0;
			z-index: 1;
			min-inline-size: 0;
			min-block-size: 52px;
			padding: 4px 7px;
			border: 1px solid var(--calculator-border);
			border-radius: 5px;
			background: #fff;
			box-shadow: inset 0 1px 2px #202e3d0d;
			font: 1.2rem/1.25 ui-monospace, monospace;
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
		.error { color: #aa2727; font: 600 .75rem/1.25 system-ui, sans-serif; white-space: normal; }

		.angle::part(base) {
			min-block-size: 19px;
			font: 600 .65rem/1 system-ui, sans-serif;
			color: #075881;
			border-color: #b2d9ef;
			background: #eef8fd;
		}
		.angle::part(label) { padding-inline: 6px; }

		.keys {
			min-inline-size: 0;
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
			grid-auto-rows: minmax(31px, 1fr);
			gap: 4px;
		}

		.key { min-inline-size: 0; min-block-size: 0; }
		.key::part(base) {
			inline-size: 100%;
			block-size: 100%;
			min-block-size: 0;
			align-items: center;
			justify-content: center;
			border-radius: 5px;
			box-shadow: 0 1px 2px #202e3d19;
			font-size: .875rem;
			line-height: 1;
			font-weight: 600;
		}
		.key::part(label) { padding-inline: 3px; }
		.key[data-key="0"] { grid-column: span 2; }
		.operator::part(base), .utility::part(base), .function::part(base) {
			background: #f4f8fa;
			color: #24445a;
		}
		.operator::part(base) { font-size: 1.05rem; color: #08618f; }
		.function::part(base) { font-size: .78rem; }
		.key:not(.equals):hover::part(base) { background: #eaf4f9; border-color: #9bc8de; }
		.key:active::part(base) { box-shadow: inset 0 1px 2px #202e3d24; }
		.sr-only {
			position: absolute;
			inline-size: 1px;
			block-size: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	`;

	@state() private accessor calculation: Calculation = emptyCalculation;
	@state() private accessor angle: AngleUnit = "deg";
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
		return html`<sl-button class="key ${button.tone ?? (button.key.length > 1 ? "function" : "")}" data-key=${button.key}
			type="button" size="small" variant=${button.tone === "equals" ? "primary" : "default"} title=${label}
			@click=${(event: MouseEvent) => this.press(button.key, event)}>
			${button.label ? html`<span aria-hidden="true">${face}</span><span class="sr-only">${label}</span>` : face}
		</sl-button>`;
	}

	protected override render() {
		const { expression, result, error } = this.calculation;
		const earlier = error ? this.pretty(expression) : result === undefined ? "" : `${this.pretty(expression)} =`;
		const shown = error ? this.labels[error] : this.pretty(result === undefined ? expression || "0" : formatResult(result));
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
					<output class="line answer ${error ? "error" : ""}" aria-live="polite" title=${shown}>${shown}</output>
				</div>
				<div class="keys" dir="ltr">${this.keys.map(button => this.renderKey(button))}</div>
			</section>
		`;
	}
}
