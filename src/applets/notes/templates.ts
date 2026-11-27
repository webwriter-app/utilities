export interface NoteSection {
	id: string;
	title: string;
	prompt?: string;
	columns?: string[];
}
type Locale = "en" | "de";
type Translation = [de: string, en: string];
type Preset = { name: Translation; sections: Translation[] };

export const presets = {
	free: { name: ["Freie Notizen", "Free notes"], sections: [["Notizen", "Notes"]] },
	experiment: { name: ["Versuchsprotokoll", "Experiment report"], sections: [
		["Fragestellung", "Research question"], ["Vermutung", "Hypothesis"], ["Aufbau und Durchführung", "Setup and procedure"],
		["Beobachtungen und Messwerte", "Observations and measurements"], ["Auswertung", "Evaluation"],
	] },
	source: { name: ["Quellenanalyse", "Source analysis"], sections: [
		["Herkunft", "Origin"], ["Kernaussage", "Main claim"], ["Belege", "Evidence"], ["Einordnung", "Context"],
	] },
	comparison: { name: ["Vergleich", "Comparison"], sections: [
		["Vergleichskriterien", "Comparison criteria"], ["Befunde zu A", "Findings for A"], ["Befunde zu B", "Findings for B"],
		["Gemeinsamkeiten und Unterschiede", "Similarities and differences"], ["Fazit", "Conclusion"],
	] },
	media: { name: ["Text oder Medien erschließen", "Analyse text or media"], sections: [
		["Kernaussage", "Main idea"], ["Wichtige Stelle", "Key passage"], ["Eigene Erklärung", "My explanation"], ["Offene Frage", "Open question"],
	] },
	solution: { name: ["Lösungsweg dokumentieren", "Document a solution"], sections: [
		["Gegeben und gesucht", "Known and unknown"], ["Ansatz", "Method"], ["Rechenweg oder Skizze", "Calculation or sketch"], ["Ergebnisprüfung", "Check the result"],
	] },
	reflection: { name: ["Lernreflexion", "Learning reflection"], sections: [
		["Das habe ich verstanden", "What I understood"], ["Hier bin ich unsicher", "What I am unsure about"], ["Nächster Schritt", "Next step"],
	] },
} satisfies Record<string, Preset>;

export type PresetId = keyof typeof presets;
export const presetOptions = (Object.keys(presets) as PresetId[]).map(value => {
	const [de, en] = presets[value].name;
	return { value, label: { _: en, de, "de-DE": de } };
});

export function resolveSections(preset: PresetId, custom: string, lang: Locale): NoteSection[] {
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
	return (presets[preset] ?? presets.free).sections.map((labels, i) => ({
		id: `${preset}-${i}`,
		title: labels[lang === "de" ? 0 : 1],
	}));
}
