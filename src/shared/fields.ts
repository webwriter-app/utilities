import { css, html } from "lit";

export function fieldLabel(label: string) {
	return html`<sl-tag slot="label" class="heading-tag" size="small" variant="neutral">${label}</sl-tag>`;
}

export const fields = css`
	:host {
		--sl-input-height-small: 1.5rem;
		--sl-input-font-size-small: .75rem;
		--sl-button-font-size-small: .75rem;
		--sl-input-border-color: var(--applet-border);
		--sl-input-label-color: var(--sl-color-neutral-700, #405163);
		--sl-input-label-font-size-small: .75rem;
	}
	:is(sl-input, sl-select, sl-textarea) {
		min-inline-size: 0;
		inline-size: 100%;
		--sl-input-spacing-small: var(--sl-spacing-x-small);
	}
	@media (pointer: coarse) {
		:host { --sl-input-height-small: 1.875rem; }
	}
	sl-button[size="small"]::part(label) { padding-inline: var(--applet-button-padding, .45rem); }
	sl-icon-button[size="small"] { font-size: .75rem; }
	sl-icon-button[size="small"]::part(base) { padding: 2px; }
	sl-select::part(display-input) { text-overflow: ellipsis; }
	.heading-tag { max-inline-size: 100%; }
	.heading-tag::part(base) {
		block-size: auto;
		min-block-size: 1.1rem;
		padding: 1px 4px;
		font-size: .7rem;
		line-height: 1.15;
		white-space: normal;
		overflow-wrap: anywhere;
	}
	sl-badge[size="small"]::part(base) {
		padding: .1em .45em;
		font-size: .65rem;
		line-height: 1.1;
	}
`;
