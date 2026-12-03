import catalog from "../../localization/notes.json";
import { appletLocale, appletMessages, settingLabel } from "../../shared/localization";

export interface NoteSection {
	id: string;
	title: string;
	prompt?: string;
	columns?: string[];
}
type Message = keyof typeof catalog["en-US"];

export const presets = {
	free: ["notes"],
	experiment: ["researchQuestion", "hypothesis", "setup", "observations", "evaluation"],
	source: ["origin", "claim", "evidence", "context"],
	comparison: ["criteria", "findingsA", "findingsB", "similarities", "conclusion"],
	media: ["mainIdea", "passage", "explanation", "openQuestion"],
	solution: ["known", "method", "sketch", "check"],
	reflection: ["understood", "unsure", "nextStep"],
} as const satisfies Record<string, readonly Message[]>;

export type PresetId = keyof typeof presets;
export const presetOptions = (Object.keys(presets) as PresetId[]).map(value => ({
	value, label: settingLabel(catalog, value),
}));

export function resolveSections(preset: PresetId, custom: string, lang: string): NoteSection[] {
	if (custom) {
		try {
			const { base, sections } = JSON.parse(custom);
			if (base === preset && Array.isArray(sections) && sections.length &&
				sections.every(section => section && typeof section.id === "string" && typeof section.title === "string" &&
					(section.prompt === undefined || typeof section.prompt === "string") &&
					(section.columns === undefined || Array.isArray(section.columns) && section.columns.every((column: unknown) => typeof column === "string")))) {
				return sections;
			}
		} catch { /* An invalid layout falls back to its preset. */ }
	}
	const labels = appletMessages(catalog, appletLocale(lang));
	return (presets[preset] ?? presets.free).map((key, i) => ({
		id: `${preset}-${i}`,
		title: labels[key],
	}));
}
