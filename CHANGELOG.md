# Change Log

All notable changes to the "rel-reverser" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

## [1.1.1] - 2026-12-17

- Add release notes to the README

## [1.1.0] - 2026-12-17

- Change Ctrl+Shift+Alt+/ to reverse only the arrow, keeping elements and multiplicities in place (it previously swapped the elements)

## [1.0.5] - 2026-12-17

- Fix the demo image link in the README

## [1.0.4] - 2026-12-17

- Swap Elements now moves multiplicities together with their elements
- Fix reversed direction text in dotted arrows such as `.up.>`
- Leave lines that are not relationships unchanged
- Reverse only direction markers in labels, not symbols inside text such as `List<String>`
- Support arrows without surrounding whitespace such as `A-->B`

## [1.0.0]

- Initial release
