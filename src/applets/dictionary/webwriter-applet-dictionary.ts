import { LitElementWw } from "@webwriter/lit";
import SlBadge from "@shoelace-style/shoelace/dist/components/badge/badge.component.js";
import SlButton from "@shoelace-style/shoelace/dist/components/button/button.component.js";
import SlIcon from "@shoelace-style/shoelace/dist/components/icon/icon.component.js";
import SlIconButton from "@shoelace-style/shoelace/dist/components/icon-button/icon-button.component.js";
import SlInput from "@shoelace-style/shoelace/dist/components/input/input.component.js";
import SlSelect from "@shoelace-style/shoelace/dist/components/select/select.component.js";
import SlOption from "@shoelace-style/shoelace/dist/components/option/option.component.js";
import SlTag from "@shoelace-style/shoelace/dist/components/tag/tag.component.js";
import "@webwriter/lit/shoelace.css";
import { css, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { appletFrame } from "../../shared/applet-frame";
import { fieldLabel, fields } from "../../shared/fields";
import { apertiumPairs, lookup, myMemoryPairs, offlinePairs, type Language, type Pair, type Provider } from "./providers";
import catalog from "../../localization/dictionary.json";
import { appletLocale, appletMessages, textDirection } from "../../shared/localization";

const providerNames: Record<Provider, string> = {
	wikdict: "WikDict", mymemory: "MyMemory", apertium: "Apertium",
};
const sourceLinks: Record<Provider, string> = {
	wikdict: "https://www.wikdict.com/page/about",
	mymemory: "https://mymemory.translated.net/",
	apertium: "https://www.apertium.org/",
};
const infoIcon = "data:image/svg+xml," + encodeURIComponent(
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor">' +
	'<circle cx="8" cy="8" r="6.5"/><path d="M8 7.1v4.1" stroke-linecap="round"/><circle cx="8" cy="4.9" r=".65" fill="currentColor" stroke="none"/></svg>'
);
type Status = "idle" | "loading" | "empty" | "unavailable";

/** Look up words with the bundled German–English dictionary or an online source. */
@customElement("webwriter-applet-dictionary")
export class WebwriterAppletDictionary extends LitElementWw {
	static scopedElements = {
		"sl-badge": SlBadge, "sl-button": SlButton, "sl-icon": SlIcon, "sl-icon-button": SlIconButton, "sl-input": SlInput,
		"sl-select": SlSelect, "sl-option": SlOption, "sl-tag": SlTag,
	};
	static styles = [appletFrame, fields, css`
		sl-icon-button::part(base) {
			box-sizing: border-box;
			min-inline-size: 24px;
			min-block-size: 24px;
		}
		:host {
			display: block;
			inline-size: 13rem;
			block-size: auto;
			min-inline-size: min(11rem, 100%);
			min-block-size: min-content;
			resize: none;
		}
		.dictionary { min-inline-size: 0; display: grid; align-content: start; gap: 4px; padding: 5px; }
		.languages, .lookup { display: grid; gap: 4px; align-items: end; }
		.languages { grid-template-columns: minmax(0,1fr) auto minmax(0,1fr); }
		.lookup { grid-template-columns: minmax(0,1fr) fit-content(45%); }
		.lookup sl-button { min-inline-size: 0; }
		.lookup sl-button::part(base) { block-size: auto; }
		.lookup sl-button::part(label) { white-space: normal; overflow-wrap: anywhere; line-height: 1.15; }
		.results { min-inline-size: 0; color: #405163; }
		.results ul {
			display: flex;
			flex-wrap: wrap;
			gap: 3px;
			list-style: none;
			margin: 0;
			padding: 4px 0;
			border-block-start: 1px solid var(--applet-border);
		}
		.results li, .result, .result sl-tag { max-inline-size: 100%; min-inline-size: 0; }
		.result::part(base) {
			min-block-size: 0;
			block-size: auto;
			border: 0;
			border-radius: 4px;
			background: transparent;
			padding: 0;
		}
		.result { --applet-button-padding: 0; }
		.result::part(label) { min-inline-size: 0; }
		.result sl-tag::part(base) {
			block-size: auto;
			min-block-size: 1.3rem;
			padding: 2px 5px;
			white-space: normal;
			text-align: start;
		}
		.result sl-tag::part(content) { display: flex; align-items: center; gap: 5px; min-inline-size: 0; }
		.result bdi { overflow-wrap: anywhere; }
		.result sl-icon { flex: none; font-size: .8rem; }
		.result:hover sl-tag::part(base) { border-color: var(--applet-accent); }
		.source { display: grid; gap: 3px; }
		.source-heading { display: flex; align-items: center; gap: 3px; }
		.source-select::part(form-control-label) {
			position: absolute;
			inline-size: 1px;
			block-size: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	`];

	@state() private accessor provider: Provider = "wikdict";
	@state() private accessor pairs: Pair[] = offlinePairs;
	@state() private accessor from: Language = "de";
	@state() private accessor to: Language = "en";
	@state() private accessor term = "";
	@state() private accessor results: string[] = [];
	@state() private accessor status: Status = "idle";
	@state() private accessor copyFeedback: { value: string; copied: boolean } | undefined = undefined;
	private requestController?: AbortController;
	private sourceChange = 0;
	private copyRequest = 0;

	private get locale() { return appletLocale(this.lang); }
	private get labels() { return appletMessages(catalog, this.locale); }

	protected override willUpdate() {
		if (!this.hasUpdated && !this.locale.startsWith("de-")) [this.from, this.to] = ["en", "de"];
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
		this.copyRequest++;
		this.copyFeedback = undefined;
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

	private async copyResult(value: string) {
		const request = ++this.copyRequest;
		const clipboard = this.ownerDocument.defaultView?.navigator.clipboard;
		let copied = false;
		if (clipboard) {
			try {
				await clipboard.writeText(value);
				copied = true;
			} catch { /* Some embedding contexts only allow copying a selection. */ }
		}
		if (request !== this.copyRequest) return;
		this.copyFeedback = { value, copied: copied || this.copySelection(value) };
	}

	private copySelection(value: string) {
		const doc = this.ownerDocument;
		const focus = this.shadowRoot?.activeElement as HTMLElement | null;
		const field = doc.createElement("textarea");
		field.value = value;
		field.readOnly = true;
		field.tabIndex = -1;
		field.style.cssText = "position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none";
		this.renderRoot.append(field);
		try {
			field.focus({ preventScroll: true });
			field.select();
			return doc.execCommand("copy");
		} catch {
			return false;
		} finally {
			field.remove();
			focus?.focus({ preventScroll: true });
		}
	}

	private renderResults() {
		const feedback = this.copyFeedback;
		const copyLabel = this.labels.copy;
		return html`
			<ul>
				${this.results.map(result => {
					const copied = feedback?.copied && feedback.value === result;
					return html`<li>
						<sl-button class="result" type="button" size="small" title=${copyLabel} aria-label=${`${copyLabel}: ${result}`}
							@click=${() => this.copyResult(result)}>
							<sl-tag size="small" variant=${copied ? "success" : "primary"}>
								<bdi lang=${this.to}>${result}</bdi>
								<sl-icon library="system" name=${copied ? "check" : "copy"} aria-hidden="true"></sl-icon>
							</sl-tag>
						</sl-button>
					</li>`;
				})}
			</ul>
			<div role="status">${feedback ? html`<sl-badge size="small" pill variant=${feedback.copied ? "success" : "warning"}>
				${feedback.copied ? this.labels.copied : this.labels.copyFailed}
			</sl-badge>` : nothing}</div>`;
	}

	protected override render() {
		const locale = this.locale;
		const sourceHeading = this.labels.source;
		const sourceLabel = this.provider === "wikdict"
			? this.labels.wikdict
			: this.labels.about.replace("{provider}", providerNames[this.provider]);
		const names = new Intl.DisplayNames(locale === "cnr" ? ["cnr", "sr-Latn"] : [locale], { type: "language" });
		const froms = [...new Set(this.pairs.map(([from]) => from))];
		const tos = this.pairs.filter(([from]) => from === this.from).map(([, to]) => to);
		const options = (list: Language[]) => repeat(list, code => `${locale}:${code}`, code =>
			html`<sl-option value=${code}>${names.of(code)}</sl-option>`);
		const messages = {
			idle: "",
			loading: this.labels.loading,
			empty: this.labels.empty,
			unavailable: this.labels.unavailable,
		};
		return html`<section class="dictionary" lang=${locale} dir=${textDirection(locale)} contenteditable="false" data-ww-capture-selection="false"
			aria-label=${this.labels.dictionary}>
			<div class="source">
				<div class="source-heading">
					<sl-tag class="heading-tag" size="small" variant="neutral" aria-hidden="true">${sourceHeading}</sl-tag>
					<sl-icon-button size="small" .src=${infoIcon} href=${sourceLinks[this.provider]} target="_blank"
						label=${sourceLabel} title=${sourceLabel}></sl-icon-button>
				</div>
				<sl-select class="source-select" size="small" hoist label=${sourceHeading} .value=${this.provider}
					@sl-change=${(e: Event) => this.changeProvider((e.currentTarget as SlSelect).value as Provider)}>
					${repeat(Object.keys(providerNames) as Provider[], provider => `${locale}:${provider}`, provider => html`<sl-option value=${provider}>
						${providerNames[provider]} · ${provider === "wikdict" ? this.labels.offline : this.labels.online}
					</sl-option>`)}
				</sl-select>
			</div>
			<div class="languages">
				<sl-select size="small" hoist .value=${this.from} ?disabled=${!froms.length}
					@sl-change=${(e: Event) => { this.from = (e.currentTarget as SlSelect).value as Language; this.selectPair(); this.resetLookup(); }}>
					${fieldLabel(this.labels.from)}${options(froms)}</sl-select>
				<sl-button size="small" type="button" aria-label=${this.labels.swap}
					?disabled=${!this.pairs.some(([from, to]) => from === this.to && to === this.from)}
					@click=${() => { [this.from, this.to] = [this.to, this.from]; this.resetLookup(); }}>⇄</sl-button>
				<sl-select size="small" hoist .value=${this.to} ?disabled=${!tos.length}
					@sl-change=${(e: Event) => { this.to = (e.currentTarget as SlSelect).value as Language; this.resetLookup(); }}>
					${fieldLabel(this.labels.to)}${options(tos)}</sl-select>
			</div>
			<div class="lookup">
				<sl-input size="small" type="search" maxlength="80" .value=${this.term}
					@sl-input=${(e: Event) => {
						this.term = (e.currentTarget as SlInput).value;
						if (this.pairs.length) this.resetLookup();
					}} @keydown=${(e: KeyboardEvent) => {
						if (e.key === "Enter" && !e.isComposing) {
							e.preventDefault();
							e.stopPropagation();
							void this.search();
						}
					}}>
					${fieldLabel(this.labels.word)}
				</sl-input>
				<sl-button size="small" type="button" variant="primary" @click=${() => this.search()} ?disabled=${!this.term.trim() || !this.pairs.length}
					>${this.labels.lookup}</sl-button>
			</div>
			<span class="sr-only" role="status">${this.results.length ? this.labels.results.replace("{count}", new Intl.NumberFormat(locale).format(this.results.length)) : messages[this.status]}</span>
			<div class="results">${this.results.length ? this.renderResults() : messages[this.status]}</div>
		</section>`;
	}
}
