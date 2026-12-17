# PlantUML Relationship Reverser

PlantUML Relationship Reverser is a tool for reversing relationships in several diagrams on PlantUML, including class diagrams, ERDs (Entity-Relationship Diagrams) and the other diagrams.

## Features

![Reversing a PlantUML relationship in the editor](images/demo.gif)

Reverse the relationship between the classes as follows.

"Class A" "\*" \*-[#blue,thickness=2]-> "1..5" "Class B" : > label\
⇔\
"Class B" "1..5" <-[#blue,thickness=2]-\* "\*" "Class A" : < label

Just place the cursor on the line you want to change and press Ctrl+Shift+/.

Pressing Ctrl+Shift+Alt+/ reverses only the relationship or arrow while keeping the classes or entities, and their multiplicities, in place.

"Class A" "1" -up-> "1..5" "Class B" : > label\
⇔\
"Class A" "1" <-up- "1..5" "Class B" : < label

It supports not only class diagrams but also other types of diagrams, such as ERDs (Entity-Relationship Diagrams).
It also supports all types of relationships and arrows supported by PlantUML.

## Release Notes

### 1.1.1

- Added release notes to this README.

### 1.1.0

**Behavior change:** Ctrl+Shift+Alt+/ now reverses only the relationship or arrow and keeps the classes or entities, and their multiplicities, in place. It previously swapped the classes or entities.

The command is now listed as "PlantUML: Reverse Arrow (Keep Elements)". Custom keybindings keep working.

### 1.0.5

- Fixed the demo image in this README.

### 1.0.4

- Arrows without surrounding whitespace, such as `A-->B`, are now supported.
- Dotted arrows with a direction, such as `.up.>`, are now reversed correctly.
- Lines that are not relationships, such as `class Foo {`, are left unchanged.
- In labels, only direction markers (`: > label`, `: label >`) are reversed, not symbols inside text such as `List<String>`.
- Multiplicities now move together with their classes or entities when swapping.

### 1.0.0

Initial release.
