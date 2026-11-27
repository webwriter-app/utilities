import { LitElementWw } from "@webwriter/lit";
import { Settings } from "@webwriter/lit/settings";
import SlButton from "@shoelace-style/shoelace/dist/components/button/button.component.js";
import SlButtonGroup from "@shoelace-style/shoelace/dist/components/button-group/button-group.component.js";
import SlDrawer from "@shoelace-style/shoelace/dist/components/drawer/drawer.component.js";
import SlInput from "@shoelace-style/shoelace/dist/components/input/input.component.js";
import SlTextarea from "@shoelace-style/shoelace/dist/components/textarea/textarea.component.js";
import "@shoelace-style/shoelace/dist/themes/light.css";
import { html, svg, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { live } from "lit/directives/live.js";
import { repeat } from "lit/directives/repeat.js";
import { appletFrame } from "../../shared/applet-frame";
import { fields } from "../../shared/fields";
import { notesStyles } from "./notes.styles";
import { presetOptions, presets, resolveSections, type NoteSection } from "./templates";

type Stroke = { points: string; time: number };
type Note = { text: string; strokes: Stroke[]; rows: string[][] };
type Draft = Record<string, Note>;
const emptyNote: Note = { text: "", strokes: [], rows: [] };
const pencil = svg`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
	<path d="M4 20l4.5-1 11-11-3.5-3.5-11 11L4 20zm10.5-14L18 9.5"/>
</svg>`;

@customElement("webwriter-applet-notes")
export class WebwriterAppletNotes extends Settings(LitElementWw, {
	template: { type: "select", default: "free", label: { _: "Note template", de: "Notizvorlage" }, options: presetOptions },
}) {
	static scopedElements = {
		"sl-button": SlButton, "sl-button-group": SlButtonGroup, "sl-drawer": SlDrawer,
		"sl-input": SlInput, "sl-textarea": SlTextarea,
	};
	static styles = [appletFrame, fields, notesStyles];

	@property({ attribute: "template-layout", reflect: true }) accessor templateLayout = "";
	@state() private accessor open = false;
	@state() private accessor ink = false;
	@state() private accessor configuring = false;
	@state() private accessor layoutDraft: NoteSection[] = [];
	@state() private accessor draft: Draft = {};
	@state() private accessor saveUnavailable = false;
	@query(".drawer-shell") private accessor shell!: HTMLElement;
	@query("sl-drawer") private accessor drawer!: SlDrawer;
	@query(".launch") private accessor launcher!: SlButton;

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

	private openDrawer() {
		if (!this.shell.matches(":popover-open")) this.shell.showPopover();
		this.open = true;
	}

	private closeDrawer() {
		this.open = false;
		this.configuring = false;
	}

	private focusDrawer(event: Event) {
		event.preventDefault();
		// The contained drawer allows focus to move back to the document.
		this.drawer.shadowRoot?.querySelector('[part="panel"]')?.setAttribute("aria-modal", "false");
		this.renderRoot.querySelector<HTMLElement>("#drawer-title")?.focus({ preventScroll: true });
	}

	private finishClosing() {
		if (this.open) return;
		if (this.shell.matches(":popover-open")) this.shell.hidePopover();
		this.launcher.focus({ preventScroll: true });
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
			const x = Math.max(0, Math.min(900, (point.clientX - left) / width * 900));
			const y = Math.max(0, Math.min(240, (point.clientY - top) / height * 240));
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
			<thead><tr>${columns.map(column => html`<th scope="col">${column}</th>`)}</tr></thead>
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

	private renderSection(section: NoteSection) {
		const note = this.draft[section.id] ?? emptyNote;
		return html`<section class="note">
			<h3>${section.title}</h3>
			${section.prompt ? html`<p class="prompt">${section.prompt}</p>` : nothing}
			${!this.ink || note.text ? html`<sl-textarea size="small" rows="2" label=${section.title} .value=${live(note.text)} ?readonly=${this.ink}
				@sl-input=${(e: Event) => this.write(section.id, { text: (e.currentTarget as SlTextarea).value })}></sl-textarea>` : nothing}
			${this.ink || note.strokes.length ? html`<svg class=${this.ink ? "ink active" : "ink"}
				viewBox="0 0 900 240" preserveAspectRatio="none" role="img" aria-label=${this.text("Handschrift", "Handwriting")}
				@pointerdown=${(e: PointerEvent) => this.startStroke(section.id, e)}
				@pointermove=${(e: PointerEvent) => this.extendStroke(section.id, e)}
				@pointerup=${(e: PointerEvent) => this.finishStroke(section.id, e)}
				@pointercancel=${(e: PointerEvent) => this.finishStroke(section.id, e)}
				@lostpointercapture=${(e: PointerEvent) => this.finishStroke(section.id, e)}>
				${note.strokes.map(stroke => svg`<polyline points=${stroke.points}></polyline>`)}
				<polyline class="preview"></polyline>
			</svg>` : nothing}
			${this.renderTable(section, note.rows)}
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
				<sl-input size="small" label=${this.text("Überschrift", "Heading")} .value=${live(section.title)} @sl-input=${(e: Event) =>
					this.updateLayout(section.id, { title: (e.currentTarget as SlInput).value })}></sl-input>
				<sl-input size="small" label=${this.text("Leitfrage", "Prompt")} .value=${live(section.prompt ?? "")} @sl-input=${(e: Event) =>
					this.updateLayout(section.id, { prompt: (e.currentTarget as SlInput).value })}></sl-input>
				<sl-input size="small" label=${this.text("Tabellenspalten (mit | trennen)", "Table columns (separate with |)")}
					.value=${(section.columns ?? []).join(" | ")} @sl-change=${(e: Event) =>
						this.updateLayout(section.id, { columns: (e.currentTarget as SlInput).value.split("|").map(x => x.trim()).filter(Boolean) })}></sl-input>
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
		const notesLabel = this.text("Notizen", "Notes");
		return html`
			<sl-button class="launch" size="small" type="button" aria-label=${notesLabel} title=${notesLabel} aria-expanded=${this.open}
				@click=${() => this.openDrawer()}>${pencil}</sl-button>
			<div class="drawer-shell" popover="manual" contenteditable="false" data-ww-capture-selection="false">
				<sl-drawer contained no-header placement="end" .label=${title} .open=${this.open}
					@sl-initial-focus=${this.focusDrawer} @sl-after-hide=${this.finishClosing} @keydown=${(e: KeyboardEvent) => {
						if (e.key === "Escape") { e.stopPropagation(); this.closeDrawer(); }
					}}>
					<header class="toolbar">
						<h2 id="drawer-title" tabindex="-1">${title}</h2>
						${this.configuring ? nothing : html`<sl-button-group label=${this.text("Eingabe", "Input mode")}>
							<sl-button size="small" type="button" variant=${this.ink ? "default" : "primary"} aria-pressed=${!this.ink}
								@click=${() => this.ink = false}>${this.text("Tippen", "Type")}</sl-button>
							<sl-button size="small" type="button" variant=${this.ink ? "primary" : "default"} aria-pressed=${this.ink}
								@click=${() => this.ink = true}>${this.text("Stift", "Pen")}</sl-button>
							<sl-button size="small" type="button" ?disabled=${!this.lastDrawn}
								@click=${() => this.undoStroke()}>${this.text("Strich zurück", "Undo stroke")}</sl-button>
						</sl-button-group>`}
						${this.editable ? html`<sl-button size="small" type="button" @click=${() => {
							this.configuring = !this.configuring;
							if (this.configuring) this.layoutDraft = this.sections;
						}}>${this.configuring ? this.text("Abbrechen", "Cancel") : this.text("Vorlage bearbeiten", "Edit template")}</sl-button>` : nothing}
						<sl-button size="small" type="button" title=${this.text("Schließen", "Close")} aria-label=${this.text("Schließen", "Close")}
							@click=${() => this.closeDrawer()}>×</sl-button>
					</header>
					<div class="sections">
						${this.configuring ? this.renderTemplateEditor() : repeat(this.sections, section => section.id, section => this.renderSection(section))}
						${this.saveUnavailable && Object.keys(this.draft).length ? html`<p class="status" role="status">${this.text(
							"Notizen bleiben nur während dieser Sitzung erhalten.", "Notes are kept for this session only.")}</p>` : nothing}
					</div>
				</sl-drawer>
			</div>`;
	}
}
