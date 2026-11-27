"""Generate compact offline applet data from the pinned WikDict SQLite releases."""
import argparse
import base64
import gzip
import hashlib
import json
from pathlib import Path
import sqlite3
import unicodedata

SOURCES = {
    "de-en": "f5851d2f49cf4be6b4526ab4f909cee030598f566f0b34a9cbf4990fd9d2d60b",
    "en-de": "81cf9f29ec2a75f66b286bd1acf5307ba0d08b8a3c7e41fda20bf75d11b98163",
}
MAX_WORDS = 30_000
OUTPUT = Path(__file__).resolve().parent.parent / "src/applets/dictionary/words.generated.ts"

def make_dictionary(source):
    entries = {}
    query = """
        SELECT written_rep, trans_list
        FROM simple_translation
        ORDER BY rel_importance DESC, max_score DESC, written_rep COLLATE BINARY
    """
    with sqlite3.connect(source.as_uri() + "?mode=ro", uri=True) as db:
        for headword, translations in db.execute(query):
            word = unicodedata.normalize("NFC", headword).strip().lower()
            if len(word) > 80 or not translations or not any(char.isalpha() for char in word):
                continue
            if len(entries) >= MAX_WORDS and word not in entries:
                break
            senses = entries.setdefault(word, [])
            for sense in translations.split(" | "):
                if sense and sense not in senses and len(senses) < 8:
                    senses.append(sense)
    payload = json.dumps(entries, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()
    return base64.b64encode(gzip.compress(payload, compresslevel=9, mtime=0)).decode()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("databases", type=Path, help="Folder containing en-de.sqlite3 and de-en.sqlite3")
    directory = parser.parse_args().databases.resolve()
    lines = [
        "// WikDict / DBnary / Wiktionary, CC BY-SA. See DICTIONARY-SOURCES.md.",
        "// Generated with scripts/generate-wikdict.py.",
        "export const compressedDictionary: Record<string, string> = {",
    ]
    for pair, checksum in SOURCES.items():
        database = directory / f"{pair}.sqlite3"
        with database.open("rb") as file:
            if hashlib.file_digest(file, "sha256").hexdigest() != checksum:
                raise ValueError(f"Unexpected WikDict release for {database}")
        lines.append(f'\t"{pair}": "{make_dictionary(database)}",')
    OUTPUT.write_text("\n".join(lines + ["};", ""]), encoding="utf-8")

if __name__ == "__main__":
    main()
