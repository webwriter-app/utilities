import { css } from "lit";

export const fields = css`
	:host {
		--sl-input-height-small: 1.9rem;
		--sl-input-border-color: var(--applet-border);
		--sl-input-label-color: var(--sl-color-neutral-700, #405163);
		--sl-input-label-font-size-small: .75rem;
	}
	:is(sl-input, sl-select, sl-textarea) {
		min-inline-size: 0;
		inline-size: 100%;
		--sl-input-spacing-small: var(--sl-spacing-x-small);
	}
	sl-select::part(display-input) { text-overflow: ellipsis; }
`;
