import { css } from "lit";

export const appletFrame = css`
	:host {
		--applet-border: var(--sl-color-neutral-300, #d6dae0);
		--applet-accent: #087db6;
		--sl-color-primary-500: #2198d0;
		--sl-color-primary-600: var(--applet-accent);
		--sl-color-primary-700: #076898;
		display: flex;
		box-sizing: border-box;
		max-inline-size: 100%;
		resize: both;
		overflow: auto;
		scrollbar-width: thin;
		border: 1px solid var(--applet-border);
		border-radius: 6px;
		box-shadow: 0 1px 4px #202e3d1c;
		background: #f8f9fa;
		color: var(--sl-color-neutral-900, #202835);
		font: 0.875rem/1.25 system-ui, sans-serif;
	}

	.sr-only {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
`;
