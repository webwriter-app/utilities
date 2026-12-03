import { matchLocale } from "@webwriter/widget/localize";
import supportedLocales from "../localization/locales.json";

export const sourceLocale = "en-US";
const targets = supportedLocales.filter(locale => locale !== sourceLocale);
const aliases = { en: sourceLocale, de: "de-DE", pt: "pt-BR", zh: "zh-Hans" };
const rtl = new Set(["ar", "fa", "he", "ur"]);

export function appletLocale(language: string) {
	return matchLocale(language, sourceLocale, targets);
}

export function textDirection(locale: string) {
	return rtl.has(locale) ? "rtl" : "ltr";
}

export function appletMessages<T>(catalog: Record<string, T>, locale: string) {
	return catalog[locale] ?? catalog[sourceLocale];
}

export function settingLabel<K extends string>(catalog: Record<string, Record<K, string>>, key: K) {
	const label: { _: string; [locale: string]: string } = { _: catalog[sourceLocale][key] };
	for (const [locale, strings] of Object.entries(catalog)) label[locale] = strings[key];
	for (const [alias, locale] of Object.entries(aliases)) label[alias] = appletMessages(catalog, locale)[key];
	return label;
}

const numberFormats = new Map<string, {
	decimal: string;
	digits: string[];
	normalize: (value: string) => string;
}>();

export function appletNumbers(locale: string, language = locale) {
	const key = `${locale}/${language}`;
	const existing = numberFormats.get(key);
	if (existing) return existing;
	let locales = [locale];
	try { locales = [...Intl.getCanonicalLocales(language.replaceAll("_", "-")), locale]; }
	catch { /* Invalid document tags use the applet fallback. */ }
	const format = new Intl.NumberFormat(locales, { useGrouping: false });
	const decimal = format.formatToParts(1.1).find(part => part.type === "decimal")?.value ?? ".";
	const digits = Array.from({ length: 10 }, (_, digit) => format.format(digit));
	const ascii = new Map([[decimal, "."], ["٫", "."]]);
	for (const set of [digits, Array.from("٠١٢٣٤٥٦٧٨٩"), Array.from("۰۱۲۳۴۵۶۷۸۹")]) {
		set.forEach((digit, i) => ascii.set(digit, String(i)));
	}
	const numbers = {
		decimal,
		digits,
		normalize: (value: string) => Array.from(value, char => ascii.get(char) ?? char).join(""),
	};
	numberFormats.set(key, numbers);
	return numbers;
}
