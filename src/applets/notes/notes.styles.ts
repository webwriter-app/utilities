import { css } from "lit";

export const notesStyles = css`
	:host {
		container-type: inline-size;
		inline-size: 22rem;
		/* Use content height even in worksheets with a previously saved height. */
		block-size: auto !important;
		resize: horizontal;
		min-inline-size: min(12rem, 100%);
		min-block-size: 7rem;
	}
	.notes {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-inline-size: 0;
		min-block-size: 0;
	}
	.toolbar, .sections { padding: 5px; }
	.toolbar {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		align-items: center;
		border-bottom: 1px solid var(--applet-border);
		background: white;
	}
	.toolbar h2 { min-inline-size: 0; max-inline-size: 100%; flex: 1 0 auto; font-size: .95rem; margin: 0; }
	.undo-stroke { --applet-button-padding: 0; }
	.undo-stroke::part(base) { inline-size: var(--sl-input-height-small); align-items: center; }
	.undo-stroke svg { display: block; }
	.sections {
		display: grid;
		align-content: start;
		gap: 5px;
	}
	.note {
		padding: 5px;
		display: grid;
		gap: 4px;
		border-radius: 5px;
		border: 1px solid var(--applet-border);
		background: white;
		min-inline-size: 0;
	}
	.note h3 { font-size: .9rem; margin: 0; }
	.note p { margin: 0; }
	.prompt { color: #526170; }
	sl-textarea[resize="none"]::part(textarea) {
		field-sizing: content;
		min-block-size: 4.25rem;
	}
	sl-textarea::part(form-control-label), .table-wrap sl-input::part(form-control-label) {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.ink-area { min-inline-size: 0; }
	.ink-headers {
		display: grid;
		border: 1px solid var(--applet-border);
		border-block-end: 0;
		border-radius: 4px 4px 0 0;
		background: #f4f7fa;
	}
	.ink-headers > span {
		min-inline-size: 0;
		padding: 3px;
		text-align: center;
		font-size: .8rem;
		overflow-wrap: anywhere;
	}
	.ink-headers > span + span { border-inline-start: 1px solid var(--applet-border); }
	.ink-headers + .ink { border-start-start-radius: 0; border-start-end-radius: 0; }
	.ink-grid line { stroke: var(--applet-border); stroke-width: 1; vector-effect: non-scaling-stroke; }
	.ink {
		display: block;
		inline-size: 100%;
		block-size: clamp(7rem, 35cqw, 14rem);
		color: #24384b;
		background: #fbfcfd;
		border: 1px solid var(--applet-border);
		border-radius: 4px;
		box-sizing: border-box;
		touch-action: none;
		cursor: crosshair;
	}
	polyline { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
	.row-actions { display: flex; gap: 4px; align-items: center; }
	.table-wrap { overflow-x: auto; }
	table { border-spacing: 4px; width: 100%; font-size: .8rem; }
	td { min-width: 4rem; }
	.status { min-height: 1.2em; color: #526170; }
`;
