import * as assert from 'assert';
import { reverseRelation } from '../reverseRelation';
import { reverseArrow } from '../reverseArrow';

// [input, reversed, arrow reversed]
const relations: [string, string, string][] = [
    // README examples
    [
        '"Class A" "*" *-[#blue,thickness=2]-> "1..5" "Class B" : > label',
        '"Class B" "1..5" <-[#blue,thickness=2]-* "*" "Class A" : < label',
        '"Class A" "*" <-[#blue,thickness=2]-* "1..5" "Class B" : < label',
    ],
    [
        '"Class A" "1" -up-> "1..5" "Class B" : > label',
        '"Class B" "1..5" <-up- "1" "Class A" : < label',
        '"Class A" "1" <-up- "1..5" "Class B" : < label',
    ],
    // one multiplicity only
    ['A "1" --> B', 'B <-- "1" A', 'A "1" <-- B'],
    ['A --> "n" B', 'B "n" <-- A', 'A <-- "n" B'],
    // heads
    ['A <|-- B', 'B --|> A', 'A --|> B'],
    ['A ||--o{ B : has', 'B }o--|| A : has', 'A }o--|| B : has'],
    ['A }|..|| B', 'B ||..|{ A', 'A ||..|{ B'],
    ['A o-- B', 'B --o A', 'A --o B'],
    ['A ->x B', 'B x<- A', 'A x<- B'],
    ['A ->> B', 'B <<- A', 'A <<- B'],
    ['A ==> B', 'B <== A', 'A <== B'],
    ['A - B', 'B - A', 'A - B'],
    // directions and styles
    ['A .up.> B', 'B <.up. A', 'A <.up. B'],
    ['A *.left.> B', 'B <.left.* A', 'A <.left.* B'],
    ['A .[#red]right.|> B', 'B <|.[#red]right. A', 'A <|.[#red]right. B'],
    ['A --up-> B', 'B <-up-- A', 'A <-up-- B'],
    ['A -[#red]> B', 'B <[#red]- A', 'A <[#red]- B'],
    ['  ClassA <-right-* ClassB: < creates', '  ClassB *-right-> ClassA: > creates', '  ClassA *-right-> ClassB: > creates'],
    // no whitespace around the arrow
    ['A-->B', 'B <-- A', 'A <-- B'],
    ['A->B: hi', 'B <- A: hi', 'A <- B: hi'],
    ['A..>B', 'B <.. A', 'A <.. B'],
    ['A.up.>B', 'B <.up. A', 'A <.up. B'],
    ['Foo-->order', 'order <-- Foo', 'Foo <-- order'],
    ['Foo*--Bar', 'Bar --* Foo', 'Foo --* Bar'],
    ['"Class A"-->"Class B"', '"Class B" <-- "Class A"', '"Class A" <-- "Class B"'],
    // other kinds of element
    ['pkg.A --> pkg.B', 'pkg.B <-- pkg.A', 'pkg.A <-- pkg.B'],
    ['A::x --> B::y : z', 'B::y <-- A::x : z', 'A::x <-- B::y : z'],
    ['[First Part] --> (Use case)', '(Use case) <-- [First Part]', '[First Part] <-- (Use case)'],
    ['顧客 --> 注文 : 行う', '注文 <-- 顧客 : 行う', '顧客 <-- 注文 : 行う'],
    // labels: only a direction marker at either end is flipped
    ['A --> B : > uses', 'B <-- A : < uses', 'A <-- B : < uses'],
    ['A --> B : uses >', 'B <-- A : uses <', 'A <-- B : uses <'],
    ['A --> B: uses < ', 'B <-- A: uses > ', 'A <-- B: uses > '],
    ['A --> B : List<String>', 'B <-- A : List<String>', 'A <-- B : List<String>'],
    ['A --> B : > List<String>', 'B <-- A : < List<String>', 'A <-- B : < List<String>'],
    ['A --> B : List<String> >', 'B <-- A : List<String> <', 'A <-- B : List<String> <'],
    ['A --> B : a < b', 'B <-- A : a < b', 'A <-- B : a < b'],
    ['A --> B <<use>> : x', 'B <-- A <<use>> : x', 'A <-- B <<use>> : x'],
    ['A --> B #line:red : > x', 'B <-- A #line:red : < x', 'A <-- B #line:red : < x'],
];

const nonRelations = [
    '',
    '@startuml sample',
    '@enduml',
    'class Foo {',
    'class Foo extends Bar',
    '}',
    'participant Foo as F',
    'skinparam classAttributeIconSize 0',
    'note left of Foo',
    'left to right direction',
    '  - name : String',
    '  +getName() : String',
    '  foo.bar()',
    '  count = 0',
    '-- title --',
    '.. title ..',
    '== section ==',
    "' A --> B",
    "'A --> B",
    '!$a = 5',
    'scale -5',
    'foo-bar baz',
    'A --> foo-bar',
];

suite('Relationship transforms', () => {
    for (const [input, reversed, arrowReversed] of relations) {
        test(`reverse: ${input}`, () => {
            assert.strictEqual(reverseRelation(input), reversed);
        });
        test(`reverse is an involution: ${reversed}`, () => {
            assert.strictEqual(reverseRelation(reverseRelation(reversed)), reversed);
        });
        test(`reverse arrow: ${input}`, () => {
            assert.strictEqual(reverseArrow(input), arrowReversed);
        });
        test(`reverse arrow is an involution: ${arrowReversed}`, () => {
            assert.strictEqual(reverseArrow(reverseArrow(arrowReversed)), arrowReversed);
        });
    }

    for (const line of nonRelations) {
        test(`left unchanged: ${JSON.stringify(line)}`, () => {
            assert.strictEqual(reverseRelation(line), line);
            assert.strictEqual(reverseArrow(line), line);
        });
    }
});
