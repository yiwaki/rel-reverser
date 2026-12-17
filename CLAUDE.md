# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

VS Code extension that reverses PlantUML relationship lines (class diagrams, ERDs, etc.) in the editor. It has two commands:

- `plantuml-helper.reverseRelation` (Ctrl+Shift+/): swaps the two elements and mirrors the arrow, so the meaning is preserved.
- `plantuml-helper.swapElements` (Ctrl+Shift+Alt+/): reverses only the arrow and the label's direction marker, keeping elements and multiplicities in place. The ID predates this behaviour and is kept so that users' custom keybindings still work; the code is in `reverseArrow.ts`.

## Commands

```sh
npm run compile      # tsc, src/ -> out/
npm run watch        # also the default build task used by F5 "Run Extension"
npm run lint         # eslint src
npm test             # pretest compiles and lints, then vscode-test launches a VS Code instance
npx vscode-test --grep "Sample test"   # single test by name; run `npm run compile` first
```

Tests run from compiled output (`out/test/**/*.test.js`), not from the TypeScript sources. `src/test/transforms.test.ts` is table-driven: add a row to `relations` (input, reversed, arrow reversed) or a line to `nonRelations`.

`vsce` is not a devDependency. `.vsix` packages and `out/` are gitignored.

## Architecture

- `src/extension.ts` registers the commands. `processLines` applies a `(line: string) => string` transform to every line touched by each selection, in one edit, replacing only lines that changed.
- `src/parseRelation.ts` holds the only regex. It splits a line into elements, multiplicities, arrow parts and label, returns `undefined` for anything that isn't a relationship, and rebuilds the line (`formatRelation`). Syntax support belongs here.
- `src/reverseArrow.ts` and `src/reverseRelation.ts` are thin transforms on top of it; the latter reuses `mirrorArrow` from the former and also exchanges the elements. They return the input unchanged when parsing fails.

The last three are pure string code with no `vscode` dependency, so they can be run directly in Node.

Parsing is deliberately conservative, since commands run on every selected line: an arrow must contain a line (`-`, `.`, `=`, `~`), words inside it must be directions (`up`, `left`, ...) or a `[style]`, and `o`/`x`/`0` count as arrow heads only when not part of a word (`A-->order`). Only elements with clear boundaries can touch the arrow without whitespace.

The keybindings require `editorLangId == plantuml`. This extension does not contribute that language, so another extension (e.g. `jebbs.plantuml`) must be installed for them to fire. `puml/sample.puml` is a file for manual testing.

## Known behaviours

- Whitespace around the arrow is normalised to single spaces (`A-->B` becomes `B <-- A`).
- Both commands flip `<`/`>` in a label only when it is a direction marker: at the start or end and set off by whitespace (`: > uses`, `: uses >`). `: List<String>` and `: >uses` are left alone.
