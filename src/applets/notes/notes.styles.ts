import { css } from "lit";

export const notesStyles = css`
	:host { inline-size: max-content; }
	.launch { flex: 1; }
	.drawer-shell {
		box-sizing: border-box;
		position: fixed;
		inset: 0 0 0 auto;
		margin: 0;
		inline-size: min(66.667dvw, 100%);
		block-size: 100dvh;
		max-block-size: none;
		padding: 0;
		border: 0;
		background: transparent;
		overflow: visible;
	}
	sl-drawer { --size: 100%; --body-spacing: 0; --sl-panel-background-color: #f8f9fa; }
	sl-drawer::part(panel) {
		border-inline-start: 1px solid var(--applet-border);
		box-shadow: -8px 0 32px #202e3d26;
		color: var(--sl-color-neutral-900, #202835);
		overflow: hidden;
	}
	sl-drawer::part(base) { overflow: visible; }
	sl-drawer::part(body) { min-block-size: 0; display: flex; flex-direction: column; overflow: hidden; }
	@media (max-width: 520px) { .drawer-shell { inline-size: 96dvw; } }
	.toolbar, .sections { padding: 10px clamp(8px, 2vw, 20px); }
	.toolbar {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		align-items: center;
		border-bottom: 1px solid var(--applet-border);
		background: white;
	}
	.toolbar h2 { min-inline-size: 0; flex: 1; font-size: .95rem; margin: 0; }
	.sections {
		flex: 1;
		overflow: auto;
		display: grid;
		align-content: start;
		gap: 9px;
	}
	.note {
		padding: 8px;
		display: grid;
		gap: 6px;
		border-radius: 5px;
		border: 1px solid var(--applet-border);
		background: white;
		min-inline-size: 0;
	}
	.note h3 { font-size: .9rem; margin: 0; }
	.note p { margin: 0; }
	.prompt { color: #526170; }
	sl-textarea::part(form-control-label), .table-wrap sl-input::part(form-control-label) {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.ink {
		display: block;
		inline-size: 100%;
		block-size: clamp(7rem, 26vw, 14rem);
		color: #24384b;
		background: #fbfcfd;
		border: 1px solid var(--applet-border);
		border-radius: 4px;
		box-sizing: border-box;
	}
	.ink.active { touch-action: none; cursor: crosshair; }
	polyline { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
	.row-actions { display: flex; gap: 4px; align-items: center; }
	.table-wrap { overflow-x: auto; }
	table { border-spacing: 4px; width: 100%; font-size: .8rem; }
	td { min-width: 4rem; }
	.status { min-height: 1.2em; color: #526170; }
`;
