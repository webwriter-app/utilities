# WebWriter Utilities

A package of compact helper widgets for WebWriter activities. Each applet can be inserted and configured separately.

## Calculator

The teacher chooses the difficulty level in the widget settings. The document stores the selection.

| Level | Functions |
| --- | --- |
| Basic | Addition, subtraction, multiplication, division and percent |
| Extended | Adds parentheses, powers, square, square root, π, reciprocal and absolute value |
| Scientific | Adds sine, cosine, tangent, logarithms, exponential functions and e, plus switching between degrees and radians |

The calculator starts at 13 × 21.5 rem and adapts to the size set in WebWriter. With the calculator focused, digits, visible operators, Enter, Backspace and Escape also work on the keyboard. German documents use a decimal comma. The calculator interprets `15 %` as `15 ÷ 100` and closes any open parentheses during calculation. It keeps results for the current session.

Switch to **Convert** to change between units of length, area, volume, mass, time or temperature. Choose a quantity and units, then type a value. The result can be sent back to the calculator for the next calculation.

## Notes

Notes are shown directly on the worksheet. Choose **Type** or **Pen** in the toolbar to switch between text fields and drawing areas in the same template. Each mode keeps its existing notes when you switch. In Pen mode, **Undo stroke** removes the last pen stroke, and measurement columns appear as a drawing grid. Drag the widget corner to adjust its width. The note fields and widget grow with the text. The teacher selects a preset from the widget settings, including free notes, experiment report, source analysis, comparison, media analysis, worked solution and learning reflection. In edit mode, **Edit template** lets the teacher change headings, prompts, section order and optional table columns.

Templates are stored in the authored document. Filled notes are personal to the reader's browser and saved locally when the widget has a document ID and storage is available. Otherwise, notes remain available during the current session.

## Dictionary

Choose a source and language pair, then enter a word and look it up. Select a result to copy it to the clipboard. WikDict works offline for a compact German–English vocabulary in both directions. MyMemory and Apertium are optional online sources. Apertium lists the supported directions for the selected source language. [Dictionary data and attribution](DICTIONARY-SOURCES.md).

## Test locally in WebWriter

```sh
npm ci
npm run dev
```

Select this folder as a local widget package in WebWriter, then insert **Calculator**, **Notes** or **Dictionary** from **Utilities**. The development build writes to `dist/widgets/`.

```sh
npm run check
npm test
npm run build
```

## Add an applet

1. Create a directory under `src/applets/` for the applet. Define its own element with a `webwriter-applet-<name>` tag and keep its logic in that directory. Use `src/shared/applet-frame.ts` for the common resizable frame. Import the Shoelace theme in the widget entry if the applet uses Shoelace controls.
2. In [package.json](package.json), add an export `./widgets/webwriter-applet-<name>.*`. Give it a `source` pointing to its entry file and a `default` pointing to `./dist/widgets/webwriter-applet-<name>.*`. Add its labels under `editingConfig` using the same export key without `.*`.
3. Build the package and check the new applet in WebWriter. The build and minifier follow the widget exports. Restart the development build after adding an export.

The package is `@webwriter/utilities`. If a document uses the previous standalone calculator, replace it with **Calculator** from this package and reapply the difficulty setting.

## License

MIT, see [LICENSE](LICENSE).
