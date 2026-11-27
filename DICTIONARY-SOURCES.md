# Dictionary data

The offline applet uses a compact German–English and English–German selection from [WikDict](https://www.wikdict.com/page/about) by Karl Bartel. WikDict extracts data from [Wiktionary](https://www.wiktionary.org/) via [DBnary](https://kaiko.getalp.org/about-dbnary/). The data is distributed under [Creative Commons Attribution-ShareAlike](https://creativecommons.org/licenses/by-sa/4.0/). The widget code has its own MIT license.

The applet indexes up to 30,000 headwords per direction from WikDict SQLite release 2_2026-11, ordered by WikDict's relative importance and translation score. Headwords are normalized and variants can be grouped under the same lookup key. Each entry stores up to eight translations, without the original grammatical metadata or examples. The dictionary is compressed for distribution, then decoded on the first lookup in each direction.

To regenerate it, download [de-en.sqlite3](https://download.wikdict.com/dictionaries/sqlite/2_2026-11/de-en.sqlite3) and [en-de.sqlite3](https://download.wikdict.com/dictionaries/sqlite/2_2026-11/en-de.sqlite3) into one directory, then run `python3 scripts/generate-wikdict.py <directory>`. The generator verifies both SHA-256 checksums.

The optional online sources send the submitted term and the selected language pair to [MyMemory](https://mymemory.translated.net/doc/spec.php) or [Apertium](https://wiki.apertium.org/wiki/Apertium-apy).
