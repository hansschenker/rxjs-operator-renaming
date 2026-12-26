# Practical RxJS Operator Naming Scheme

*Hans Schenker and ChatGPT (OpenAI) · RxJS 7.8.2*

**[Open the interactive lessons in your browser](https://netxpert.ch/rxjs-operator-renaming/)** · [Modifiers](https://netxpert.ch/rxjs-operator-renaming/#modifier) · [Input forms](https://netxpert.ch/rxjs-operator-renaming/#form) · [Naming Test](https://netxpert.ch/rxjs-operator-renaming/#test)

**Operator Name = Behavioral Root + [Explicit Behavioral Modifier] + [Explicit Input Form]**

Start with one question. **What happens to each value?** Send 1, 2 and 3 through each example, then complete the source. Cover the last column and predict what reaches the observer.

| Behavioral Root | What it does | Try it in RxJS | What reaches the observer |
| --- | --- | --- | --- |
| `map` | Transform each value. | `map(n => n * 2)` | 2, 4, 6 |
| `filter` | Keep values that pass a test. | `filter(n => n > 1)` | 2, 3 |
| `take` | Keep the part you need. | `take(2)` | 1, 2, then early completion |
| `skip` | Leave part of the sequence out. | `skip(2)` | 3 |

## Learn to read a name

Start with `map`, predict a result and select **Show the result**. Choose a colored name to see its original spelling.

For offline use, [download the lessons](https://github.com/hansschenker/rxjs-operator-renaming/raw/refs/heads/main/index.html) and open `index.html` in a browser. The lessons and CSV export work offline. The source links need internet access.

| Step | Ask yourself | Try this comparison |
| --- | --- | --- |
| 1. [62 Behavioral Roots](naming-lessons.md#behavioral-roots) | What is the action or strategy? | Does `scan` or `reduce` show the total after each value? |
| 2. [14 Modifiers](naming-lessons.md#modifiers) | Which variation applies? | For A, B, A, do `History` and `Consecutive` treat the second A alike? |
| 3. [16 Input Forms](naming-lessons.md#input-forms) | What do I supply? | `Signal` takes a Control Source directly. `When` takes a factory or selector that returns one. |
| 4. [114 names in the Naming Test](practical-naming.md#naming-test) | Can I predict the behavior from the name? | Compare your reading with the proposal, then follow the original name to the RxJS source. |

The brackets mark optional parts. Read the proposal **`takeLastCount(2)`** from left to right. The root `take` says to keep values. The modifier `Last` selects the end. The input form `Count` tells you that 2 means two values. In RxJS, write `takeLast(2)`.

If the source sends A, B and C and stays open, the observer is still waiting. Normal completion releases B and C separately. Disconnecting first discards them. A name can help you choose an operator. A small experiment tells you when it acts.

## Naming Test

[Read the full scheme and the two-column table](practical-naming.md). We keep 91 names and change 23. Four changes select existing aliases. The remaining 19 are teaching proposals, including `auditWhen`, `bufferSignal` and `publishCurrentFromInitial`. Use the original RxJS names in executable code.

## Essential Statement

> A well-designed operator name makes implicit behavior explicit, reveals the expected input form and enables the programmer to predict the behavior before consulting the documentation.

## Verify the examples

Open `index.html` directly to learn. To check the inventory and run the behavior tests locally, install Node.js and run the following commands from the project directory.

```bash
npm ci
npm test
```

The checks compare all 114 names with the RxJS 7.8.2 exports, verify the three lists, and exercise selected examples on a virtual clock. After editing the interactive data, run `npm run refresh` to update the Markdown tables.
