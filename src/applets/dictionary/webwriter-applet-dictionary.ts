import { LitElementWw } from "@webwriter/lit";
import SlButton from "@shoelace-style/shoelace/dist/components/button/button.component.js";
import "@shoelace-style/shoelace/dist/themes/light.css";
import { css, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { appletFrame } from "../../shared/applet-frame";
import { fields } from "../../shared/fields";
import { apertiumPairs, lookup, myMemoryPairs, offlinePairs, type Language, type Pair, type Provider } from "./providers";

const providerNames: Record<Provider, string> = {
	wikdict: "WikDict · offline", mymemory: "MyMemory · online", apertium: "Apertium · online",
};
const sourceLinks: Record<Provider, string> = {
	wikdict: "https://www.wikdict.com/page/about",
	mymemory: "https://mymemory.translated.net/",
	apertium: "https://www.apertium.org/",
};
type Status = "idle" | "loading" | "empty" | "unavailable";

@customElement("webwriter-applet-dictionary")
export class WebwriterAppletDictionary extends LitElementWw {
	static scopedElements = { "sl-button": SlButton };
	static styles = [appletFrame, fields, css`
		:host { inline-size: 275px; min-inline-size: min(175px, 100%); }
		.dictionary { flex: 1; min-inline-size: 0; display: grid; align-content: start; gap: 6px; padding: 7px; }
		.languages, .lookup { display: grid; gap: 5px; align-items: end; }
		.languages { grid-template-columns: minmax(0,1fr) auto minmax(0,1fr); }
		.lookup { grid-template-columns: minmax(0,1fr) auto; }
		.results ol { margin: 0; padding-inline-start: 1.35rem; }
		.results li { overflow-wrap: anywhere; }
		.results { color: #405163; }
		.results a { color: #08618f; font-size: .75rem; }
	`];

	@state() private accessor provider: Provider = "wikdict";
	@state() private accessor pairs: Pair[] = offlinePairs;
	@state() private accessor from: Language = "de";
	@state() private accessor to: Language = "en";
	@state() private accessor term = "";
	@state() private accessor results: string[] = [];
	@state() private accessor status: Status = "idle";
	private requestController?: AbortController;
	private sourceChange = 0;

	private get locale() { return this.lang.toLowerCase().startsWith("de") ? "de" : "en"; }
	private text(de: string, en: string) { return this.locale === "de" ? de : en; }

	protected override willUpdate() {
		if (!this.hasUpdated && this.locale === "en") [this.from, this.to] = ["en", "de"];
	}

	override disconnectedCallback() {
		this.resetLookup();
		super.disconnectedCallback();
	}

	private resetLookup() {
		this.requestController?.abort();
		this.requestController = undefined;
		this.results = [];
		this.status = "idle";
	}

	private async changeProvider(provider: Provider) {
		const change = ++this.sourceChange;
		this.provider = provider;
		this.resetLookup();
		if (provider === "apertium") {
			this.pairs = [];
			this.status = "loading";
			try {
				const pairs = await apertiumPairs();
				if (change !== this.sourceChange) return;
				this.pairs = pairs;
				this.status = pairs.length ? "idle" : "unavailable";
			} catch {
				if (change === this.sourceChange) this.status = "unavailable";
				return;
			}
		} else {
			this.pairs = provider === "wikdict" ? offlinePairs : myMemoryPairs;
		}
		this.selectPair();
	}

	private selectPair() {
		const candidates = this.pairs.filter(([from]) => from === this.from);
		const pair = candidates.find(([, to]) => to === this.to) ?? candidates[0] ?? this.pairs[0];
		if (pair) [this.from, this.to] = pair;
	}

	private async search() {
		const term = this.term.trim();
		if (!term || !this.pairs.some(([from, to]) => from === this.from && to === this.to)) return;
		this.resetLookup();
		const controller = this.requestController = new AbortController();
		this.status = "loading";
		try {
			const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]);
			const result = await lookup(this.provider, term, this.from, this.to, signal);
			if (controller !== this.requestController) return;
			this.results = result;
			this.status = result.length ? "idle" : "empty";
		} catch {
			if (controller === this.requestController) this.status = "unavailable";
		}
	}

	protected override render() {
		const names = new Intl.DisplayNames(this.locale, { type: "language" });
		const froms = [...new Set(this.pairs.map(([from]) => from))];
		const tos = this.pairs.filter(([from]) => from === this.from).map(([, to]) => to);
		const options = (list: Language[], selected: Language) => list.map(code =>
			html`<option value=${code} ?selected=${code === selected}>${names.of(code)}</option>`);
		const messages = {
			idle: "",
			loading: this.text("Lädt …", "Loading …"),
			empty: this.text("Kein Treffer. Andere Quelle ausprobieren.", "No match. Try another source."),
			unavailable: this.text("Quelle gerade nicht verfügbar.", "Source temporarily unavailable."),
		};
		return html`<section class="dictionary" contenteditable="false" data-ww-capture-selection="false"
			aria-label=${this.text("Wörterbuch", "Dictionary")}>
			<label>${this.text("Quelle", "Source")} <select .value=${this.provider} @change=${(e: Event) =>
				this.changeProvider((e.target as HTMLSelectElement).value as Provider)}>
				${(Object.keys(providerNames) as Provider[]).map(provider => html`<option value=${provider}>${providerNames[provider]}</option>`)}
			</select></label>
			<div class="languages">
				<label>${this.text("Von", "From")} <select .value=${this.from} ?disabled=${!froms.length}
					@change=${(e: Event) => { this.from = (e.target as HTMLSelectElement).value as Language; this.selectPair(); this.resetLookup(); }}>
					${options(froms, this.from)}</select></label>
				<sl-button size="small" type="button" aria-label=${this.text("Sprachen tauschen", "Swap languages")}
					?disabled=${!this.pairs.some(([from, to]) => from === this.to && to === this.from)}
					@click=${() => { [this.from, this.to] = [this.to, this.from]; this.resetLookup(); }}>⇄</sl-button>
				<label>${this.text("Nach", "To")} <select .value=${this.to} ?disabled=${!tos.length}
					@change=${(e: Event) => { this.to = (e.target as HTMLSelectElement).value as Language; this.resetLookup(); }}>
					${options(tos, this.to)}</select></label>
			</div>
			<div class="lookup">
				<label>${this.text("Begriff", "Word")} <input type="search" maxlength="80" .value=${this.term}
					@input=${(e: Event) => {
						this.term = (e.target as HTMLInputElement).value;
						if (this.pairs.length) this.resetLookup();
					}} @keydown=${(e: KeyboardEvent) => {
						if (e.key === "Enter" && !e.isComposing) {
							e.preventDefault();
							e.stopPropagation();
							void this.search();
						}
					}}></label>
				<sl-button size="small" type="button" variant="primary" @click=${() => this.search()} ?disabled=${!this.term.trim() || !this.pairs.length}
					>${this.text("Suchen", "Look up")}</sl-button>
			</div>
			<div class="results" aria-live="polite">
				${this.results.length ? html`<ol>${this.results.map(result => html`<li>${result}</li>`)}</ol>
					<a href=${sourceLinks[this.provider]} rel="noopener noreferrer" target="_blank">${this.provider === "wikdict" ? "WikDict · CC BY-SA" : providerNames[this.provider]}</a>`
					: messages[this.status] || nothing}
			</div>
		</section>`;
	}
}
