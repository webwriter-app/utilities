import { compressedDictionary } from "./words.generated";

export type Provider = "wikdict" | "mymemory" | "apertium";
export const languages = {
	de: "deu", en: "eng", fr: "fra", es: "spa", it: "ita", pt: "por",
	nl: "nld", pl: "pol", tr: "tur", uk: "ukr", ar: "ara", ca: "cat", gl: "glg",
} as const;
export type Language = keyof typeof languages;
export type Pair = [from: Language, to: Language];
export const offlinePairs: Pair[] = [["de", "en"], ["en", "de"]];
const onlineLanguages = Object.keys(languages) as Language[];
export const myMemoryPairs: Pair[] = onlineLanguages.flatMap(from =>
	onlineLanguages.filter(to => to !== from).map((to): Pair => [from, to]));

const apertiumBase = "https://www.apertium.org/apy";
const apertiumLanguage = new Map(Object.entries(languages).map(([short, long]) => [long as string, short as Language]));
let apertiumPairRequest: Promise<Pair[]> | undefined;

async function request(url: URL, signal?: AbortSignal) {
	const response = await fetch(url, { signal, credentials: "omit", referrerPolicy: "no-referrer" });
	if (!response.ok) throw new Error("Dictionary request failed");
	return response.json();
}

export function apertiumPairs() {
	if (!apertiumPairRequest) {
		apertiumPairRequest = request(new URL("listPairs", apertiumBase + "/"), AbortSignal.timeout(8000))
			.then(result => {
				if (!Array.isArray(result.responseData)) throw new Error("Language pairs unavailable");
				const pairs: Pair[] = [];
				for (const pair of result.responseData) {
					const from = apertiumLanguage.get(pair.sourceLanguage);
					const to = apertiumLanguage.get(pair.targetLanguage);
					if (from && to && from !== to) pairs.push([from, to]);
				}
				return pairs;
			}).catch(error => { apertiumPairRequest = undefined; throw error; });
	}
	return apertiumPairRequest;
}

export function normalizeWord(word: string) {
	return word.normalize("NFC").trim().toLowerCase();
}

type WordList = Record<string, string[]>;
const dictionaries = new Map<string, Promise<WordList>>();

function loadDictionary(from: Language, to: Language): Promise<WordList> {
	const key = `${from}-${to}`;
	const encoded = compressedDictionary[key];
	if (!encoded) return Promise.resolve({});
	let dictionary = dictionaries.get(key);
	if (!dictionary) {
		const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
		const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
		dictionary = new Response(stream).json();
		dictionaries.set(key, dictionary!);
	}
	return dictionary!;
}

export async function lookup(provider: Provider, term: string, from: Language, to: Language, signal?: AbortSignal): Promise<string[]> {
	if (provider === "wikdict") {
		const entries = await loadDictionary(from, to);
		const word = normalizeWord(term);
		return Object.hasOwn(entries, word) ? entries[word] : [];
	}

	const url = provider === "mymemory" ? new URL("https://api.mymemory.translated.net/get") : new URL(apertiumBase + "/translate");
	url.searchParams.set("q", term);
	url.searchParams.set("langpair", provider === "mymemory" ? `${from}|${to}` : `${languages[from]}|${languages[to]}`);
	const result = await request(url, signal);
	if (Number(result.responseStatus) !== 200) throw new Error("Translation provider unavailable");
	const translated: unknown = result.responseData?.translatedText;
	const values: string[] = [];
	if (typeof translated === "string" && translated.trim() && !translated.startsWith("*")) values.push(translated);
	if (provider === "mymemory" && Array.isArray(result.matches)) {
		for (const match of result.matches) {
			if (typeof match.segment === "string" && normalizeWord(match.segment) === normalizeWord(term) && typeof match.translation === "string") {
				values.push(match.translation);
			}
		}
	}
	return [...new Set(values.map(value => value.trim()).filter(Boolean))].slice(0, 8);
}
