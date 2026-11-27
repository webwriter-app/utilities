# WebWriter Calculator

A compact companion widget for worksheets. In the widget settings the teacher chooses the **difficulty level**. It is stored in the document and decides which functions are available.

| Level | Functions |
| --- | --- |
| Basic | Addition, subtraction, multiplication, division and percent |
| Extended | Adds parentheses, powers, square, square root, π, reciprocal and absolute value |
| Scientific | Adds sine, cosine, tangent, logarithms, exponential functions and e, plus switching between degrees and radians |

The corner of the widget can be dragged in both directions. The keys work with mouse and touch. While the calculator has focus, digits, the visible operators, Enter, Backspace and Escape also work on the keyboard. In German documents the calculator shows a decimal comma. `15 %` means `15 ÷ 100`. When calculating, parentheses that are still open are closed. The entered expression stays visible in the display, and results are kept for the current session only.

## Test locally in WebWriter

```sh
npm ci
npm run dev
```

Pick this folder in WebWriter as a local widget package and drag **Calculator** into the document. The build lands in `dist/widgets/`.

```sh
npm run check
npm test
npm run build
```

## License

MIT, see [LICENSE](LICENSE).
