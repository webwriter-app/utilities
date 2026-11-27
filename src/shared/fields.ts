import { css } from "lit";

export const fields = css`
	label {
		min-inline-size: 0;
		display: grid;
		gap: 3px;
		color: var(--sl-color-neutral-700, #405163);
		font-size: .75rem;
	}
	:is(input, select, textarea) {
		box-sizing: border-box;
		inline-size: 100%;
		min-inline-size: 0;
		min-block-size: 1.9rem;
		border: 1px solid var(--applet-border);
		border-radius: 4px;
		padding: 4px 6px;
		background: white;
		color: var(--sl-color-neutral-900, #202835);
		font: inherit;
	}
	:is(input, select, textarea):focus-visible {
		outline: 2px solid var(--applet-accent);
		outline-offset: 1px;
	}
`;
