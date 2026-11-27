import { LitElementWw } from "@webwriter/lit";
import { Settings } from "@webwriter/lit/settings";
import SlButton from "@shoelace-style/shoelace/dist/components/button/button.component.js";
import SlButtonGroup from "@shoelace-style/shoelace/dist/components/button-group/button-group.component.js";
import SlInput from "@shoelace-style/shoelace/dist/components/input/input.component.js";
import SlTag from "@shoelace-style/shoelace/dist/components/tag/tag.component.js";
import SlTextarea from "@shoelace-style/shoelace/dist/components/textarea/textarea.component.js";
import "@shoelace-style/shoelace/dist/themes/light.css";
import { html, svg, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import { repeat } from "lit/directives/repeat.js";
import { appletFrame } from "../../shared/applet-frame";
import { fieldLabel, fields } from "../../shared/fields";
import { notesStyles } from "./notes.styles";
import { presetOptions, presets, resolveSections, type NoteSection } from "./templates";

type Stroke = { points: string; time: number };
type Note = { text: string; strokes: Stroke[]; rows: string[][] };
type Draft = Record<string, Note>;
const emptyNote: Note = { text: "", strokes: [], rows: [] };
const inkWidth = 900;
const inkHeight = 240;
const textareaResize = CSS.supports("field-sizing", "content") ? "none" : "auto";

@customElement("webwriter-applet-notes")
export class WebwriterAppletNotes extends Settings(LitElementWw, {
	template: { type: "select", default: "free", label: { _: "Note template", de: "Notizvorlage" }, options: presetOptions },
}) {
	static scopedElements = {
		"sl-button": SlButton, "sl-button-group": SlButtonGroup,
		"sl-input": SlInput, "sl-tag": SlTag, "sl-textarea": SlTextarea,
	};
	static styles = [appletFrame, fields, notesStyles];

	@property({ attribute: "template-layout", reflect: true }) accessor templateLayout = "";
	@state() private accessor ink = false;
	@state() private accessor configuring = false;
	@state() private accessor layoutDraft: NoteSection[] = [];
	@state() private accessor draft: Draft = {};
	@state() private accessor saveUnavailable = false;

	private drawings = new Map<string, { pointer: number; points: string[] }>();
	private memory = new Map<string, Draft>();
	private static storagePrefix = "webwriter-applet-notes/v1/";

	private get locale() { return this.lang.toLowerCase().startsWith("de") ? "de" : "en"; }
	private text(de: string, en: string) { return this.locale === "de" ? de : en; }
	private get sections() { return resolveSections(this.template, this.templateLayout, this.locale); }
	private get storageKey() {
		if (!this.id) return undefined;
		const { origin, pathname, search } = this.ownerDocument.location ?? location;
		return WebwriterAppletNotes.storagePrefix + JSON.stringify([origin, pathname, search, this.id, this.template]);
	}

	protected override willUpdate(changed: PropertyValues) {
		super.willUpdate(changed);
		if (this.configuring && !this.editable) this.configuring = false;
		if (!this.hasUpdated || changed.has("template")) {
			this.draft = this.memory.get(this.template) ?? {};
			const key = this.storageKey;
			this.saveUnavailable = !key;
			if (key) {
				try {
					const stored = this.ownerDocument.defaultView!.localStorage.getItem(key);
					if (stored) this.draft = JSON.parse(stored);
				} catch { this.saveUnavailable = true; }
			}
			this.drawings.clear();
			this.configuring = false;
		}
	}

	private write(id: string, change: Partial<Note>) {
		const next = { ...this.draft, [id]: { ...(this.draft[id] ?? emptyNote), ...change } };
		this.draft = next;
		this.memory.set(this.template, next);
		const key = this.storageKey;
		if (key) {
			try { this.ownerDocument.defaultView!.localStorage.setItem(key, JSON.stringify(next)); }
			catch { this.saveUnavailable = true; }
		}
	}

	private startStroke(id: string, e: PointerEvent) {
		if (!this.ink || e.button !== 0 || this.drawings.has(id)) return;
		const area = e.currentTarget as SVGSVGElement;
		area.setPointerCapture(e.pointerId);
		this.drawings.set(id, { pointer: e.pointerId, points: [] });
		this.extendStroke(id, e);
	}

	private extendStroke(id: string, e: PointerEvent) {
		const stroke = this.drawings.get(id);
		if (stroke?.pointer !== e.pointerId) return;
		const area = e.currentTarget as SVGSVGElement;
		const { left, top, width, height } = area.getBoundingClientRect();
		if (!width || !height) return;
		const samples = e.getCoalescedEvents?.() ?? [];
		for (const point of samples.length ? samples : [e]) {
			const x = Math.max(0, Math.min(inkWidth, (point.clientX - left) / width * inkWidth));
			const y = Math.max(0, Math.min(inkHeight, (point.clientY - top) / height * inkHeight));
			stroke.points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
		}
		area.querySelector(".preview")?.setAttribute("points", stroke.points.join(" "));
	}

	private finishStroke(id: string, e: PointerEvent) {
		const stroke = this.drawings.get(id);
		if (stroke?.pointer !== e.pointerId) return;
		if (e.type === "pointerup") this.extendStroke(id, e);
		this.drawings.delete(id);
		const area = e.currentTarget as SVGSVGElement;
		area.querySelector(".preview")?.removeAttribute("points");
		if (e.type !== "pointerup" || !stroke.points.length) return;
		const first = stroke.points[0];
		if (stroke.points.every(point => point === first)) {
			const [x, y] = first.split(",").map(Number);
			stroke.points.push(`${x + .1},${y}`);
		}
		this.write(id, { strokes: [...(this.draft[id]?.strokes ?? []), { points: stroke.points.join(" "), time: performance.timeOrigin + performance.now() }] });
	}

	private get lastDrawn() {
		let latest = -Infinity;
		let id: string | undefined;
		for (const section of this.sections) {
			const last = this.draft[section.id]?.strokes.at(-1);
			if (last && last.time > latest) { latest = last.time; id = section.id; }
		}
		return id;
	}

	private undoStroke() {
		const id = this.lastDrawn;
		if (id) this.write(id, { strokes: this.draft[id].strokes.slice(0, -1) });
	}

	private renderTable(section: NoteSection, rows: string[][]) {
		const columns = section.columns ?? [];
		if (!columns.length) return nothing;
		return html`<div class="table-wrap"><table aria-label=${section.title}>
			<thead><tr>${columns.map(column => html`<th scope="col"><sl-tag class="heading-tag" size="small" variant="neutral">${column}</sl-tag></th>`)}</tr></thead>
			<tbody>${rows.map((row, i) => html`<tr>${columns.map((column, j) => html`<td>
				<sl-input size="small" label=${`${column}, ${i + 1}`} .value=${live(row[j] ?? "")}
					@sl-input=${(e: Event) => {
						const next = rows.map(values => [...values]);
						next[i][j] = (e.currentTarget as SlInput).value;
						this.write(section.id, { rows: next });
					}}></sl-input>
			</td>`)}</tr>`)}</tbody>
		</table><sl-button size="small" type="button" @click=${() => this.write(section.id, { rows: [...rows, columns.map(() => "")] })}>
			${this.text("Messwert hinzufügen", "Add measurement")}</sl-button></div>`;
	}

	private renderInk(section: NoteSection, strokes: Stroke[]) {
		const columns = section.columns ?? [];
		return html`<div class="ink-area">
			${columns.length ? html`<div class="ink-headers"
				style=${`grid-template-columns: repeat(${columns.length}, minmax(0, 1fr))`}>
				${columns.map(column => html`<span><sl-tag class="heading-tag" size="small" variant="neutral">${column}</sl-tag></span>`)}
			</div>` : nothing}
			<svg class="ink" viewBox=${`0 0 ${inkWidth} ${inkHeight}`} preserveAspectRatio="none" role="img"
				aria-label=${`${this.text("Handschrift", "Handwriting")}: ${section.title}`}
				@pointerdown=${(e: PointerEvent) => this.startStroke(section.id, e)}
				@pointermove=${(e: PointerEvent) => this.extendStroke(section.id, e)}
				@pointerup=${(e: PointerEvent) => this.finishStroke(section.id, e)}
				@pointercancel=${(e: PointerEvent) => this.finishStroke(section.id, e)}
				@lostpointercapture=${(e: PointerEvent) => this.finishStroke(section.id, e)}>
				${columns.length ? svg`<g class="ink-grid" aria-hidden="true">
					${columns.slice(1).map((_, i) => {
						const x = inkWidth * (i + 1) / columns.length;
						return svg`<line x1=${x} x2=${x} y1="0" y2=${inkHeight}></line>`;
					})}
					${[.25, .5, .75].map(fraction => svg`<line x1="0" x2=${inkWidth}
						y1=${inkHeight * fraction} y2=${inkHeight * fraction}></line>`)}
				</g>` : nothing}
				${strokes.map(stroke => svg`<polyline points=${stroke.points}></polyline>`)}
				<polyline class="preview"></polyline>
			</svg>
		</div>`;
	}

	private renderSection(section: NoteSection) {
		const note = this.draft[section.id] ?? emptyNote;
		return html`<section class="note">
			<h3><sl-tag class="heading-tag" size="small" variant="neutral">${section.title}</sl-tag></h3>
			${section.prompt ? html`<p class="prompt">${section.prompt}</p>` : nothing}
			${this.ink ? this.renderInk(section, note.strokes) : html`<sl-textarea size="medium" resize=${textareaResize} rows="2" label=${section.title} .value=${live(note.text)}
				@sl-input=${(e: Event) => this.write(section.id, { text: (e.currentTarget as SlTextarea).value })}></sl-textarea>
				${this.renderTable(section, note.rows)}`}
		</section>`;
	}

	private updateLayout(id: string, change: Partial<NoteSection>) {
		this.layoutDraft = this.layoutDraft.map(section => section.id === id ? { ...section, ...change } : section);
	}

	private moveSection(i: number, delta: number) {
		const next = [...this.layoutDraft];
		[next[i], next[i + delta]] = [next[i + delta], next[i]];
		this.layoutDraft = next;
	}

	private renderTemplateEditor() {
		return html`
			${repeat(this.layoutDraft, section => section.id, (section, i) => html`<section class="note">
				<sl-input size="small" .value=${live(section.title)} @sl-input=${(e: Event) =>
					this.updateLayout(section.id, { title: (e.currentTarget as SlInput).value })}>
					${fieldLabel(this.text("Überschrift", "Heading"))}
				</sl-input>
				<sl-input size="small" .value=${live(section.prompt ?? "")} @sl-input=${(e: Event) =>
					this.updateLayout(section.id, { prompt: (e.currentTarget as SlInput).value })}>
					${fieldLabel(this.text("Leitfrage", "Prompt"))}
				</sl-input>
				<sl-input size="small"
					.value=${(section.columns ?? []).join(" | ")} @sl-change=${(e: Event) =>
						this.updateLayout(section.id, { columns: (e.currentTarget as SlInput).value.split("|").map(x => x.trim()).filter(Boolean) })}>
					${fieldLabel(this.text("Tabellenspalten (mit | trennen)", "Table columns (separate with |)"))}
				</sl-input>
				<div class="row-actions">
					<sl-button size="small" type="button" aria-label=${this.text("Nach oben", "Move up")} ?disabled=${i === 0}
						@click=${() => this.moveSection(i, -1)}>↑</sl-button>
					<sl-button size="small" type="button" aria-label=${this.text("Nach unten", "Move down")} ?disabled=${i === this.layoutDraft.length - 1}
						@click=${() => this.moveSection(i, 1)}>↓</sl-button>
					<sl-button size="small" type="button" ?disabled=${this.layoutDraft.length <= 1}
						@click=${() => this.layoutDraft = this.layoutDraft.filter(item => item.id !== section.id)}>${this.text("Entfernen", "Remove")}</sl-button>
				</div>
			</section>`)}
			<div class="row-actions">
				<sl-button size="small" type="button" @click=${() => this.layoutDraft = [...this.layoutDraft, {
					id: crypto.randomUUID(), title: this.text("Neuer Abschnitt", "New section"),
				}]}>${this.text("Abschnitt hinzufügen", "Add section")}</sl-button>
				<sl-button size="small" type="button" variant="primary" ?disabled=${this.layoutDraft.some(section => !section.title.trim())}
					@click=${() => {
						this.templateLayout = JSON.stringify({ base: this.template, sections: this.layoutDraft });
						this.configuring = false;
					}}>${this.text("Vorlage speichern", "Save template")}</sl-button>
			</div>`;
	}

	protected override render() {
		const title = (presets[this.template] ?? presets.free).name[this.locale === "de" ? 0 : 1];
		return html`<section class="notes" aria-labelledby="notes-title" contenteditable="false" data-ww-capture-selection="false">
			<header class="toolbar">
				<h2 id="notes-title"><sl-tag class="heading-tag" size="small" variant="primary">${title}</sl-tag></h2>
				${this.configuring ? nothing : html`<sl-button-group label=${this.text("Eingabe", "Input mode")}>
					<sl-button size="small" type="button" variant=${this.ink ? "default" : "primary"} aria-pressed=${!this.ink}
						@click=${() => { this.drawings.clear(); this.ink = false; }}>${this.text("Tippen", "Type")}</sl-button>
					<sl-button size="small" type="button" variant=${this.ink ? "primary" : "default"} aria-pressed=${this.ink}
						@click=${() => this.ink = true}>${this.text("Stift", "Pen")}</sl-button>
					<sl-button class="undo-stroke" size="small" type="button" title=${this.text("Strich zurück", "Undo stroke")}
						?disabled=${!this.ink || !this.lastDrawn} @click=${() => this.undoStroke()}>
						<svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
							<path d="M2 6h8a3 3 0 0 1 0 6H8M2 6l3-3M2 6l3 3"/>
						</svg>
						<span class="sr-only">${this.text("Strich zurück", "Undo stroke")}</span>
					</sl-button>
				</sl-button-group>`}
				${this.editable ? html`<sl-button size="small" type="button" @click=${() => {
					this.configuring = !this.configuring;
					if (this.configuring) {
						this.drawings.clear();
						this.layoutDraft = this.sections;
					}
				}}>${this.configuring ? this.text("Abbrechen", "Cancel") : this.text("Vorlage bearbeiten", "Edit template")}</sl-button>` : nothing}
			</header>
			<div class="sections">
				${this.configuring ? this.renderTemplateEditor() : repeat(this.sections, section => section.id, section => this.renderSection(section))}
				${this.saveUnavailable && Object.keys(this.draft).length ? html`<p class="status" role="status">${this.text(
					"Notizen bleiben nur während dieser Sitzung erhalten.", "Notes are kept for this session only.")}</p>` : nothing}
			</div>
		</section>`;
	}
}
