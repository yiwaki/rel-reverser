import * as assert from 'assert';
import { reverseRelation } from '../reverseRelation';
import { swapElements } from '../swapElements';

// [input, reversed, swapped]
const relations: [string, string, string][] = [
    // README examples
    [
        '"Class A" "*" *-[#blue,thickness=2]-> "1..5" "Class B" : > label',
        '"Class B" "1..5" <-[#blue,thickness=2]-* "*" "Class A" : < label',
        '"Class B" "1..5" *-[#blue,thickness=2]-> "*" "Class A" : > label',
    ],
    [
        '"Class A" "1" -up-> "1..5" "Class B" : > label',
        '"Class B" "1..5" <-up- "1" "Class A" : < label',
        '"Class B" "1..5" -up-> "1" "Class A" : > label',
    ],
    // one multiplicity only
    ['A "1" --> B', 'B <-- "1" A', 'B --> "1" A'],
    ['A --> "n" B', 'B "n" <-- A', 'B "n" --> A'],
    // heads
    ['A <|-- B', 'B --|> A', 'B <|-- A'],
    ['A ||--o{ B : has', 'B }o--|| A : has', 'B ||--o{ A : has'],
    ['A }|..|| B', 'B ||..|{ A', 'B }|..|| A'],
    ['A o-- B', 'B --o A', 'B o-- A'],
    ['A ->x B', 'B x<- A', 'B ->x A'],
    ['A ->> B', 'B <<- A', 'B ->> A'],
    ['A ==> B', 'B <== A', 'B ==> A'],
    ['A - B', 'B - A', 'B - A'],
    // directions and styles
    ['A .up.> B', 'B <.up. A', 'B .up.> A'],
    ['A *.left.> B', 'B <.left.* A', 'B *.left.> A'],
    ['A .[#red]right.|> B', 'B <|.[#red]right. A', 'B .[#red]right.|> A'],
    ['A --up-> B', 'B <-up-- A', 'B --up-> A'],
    ['A -[#red]> B', 'B <[#red]- A', 'B -[#red]> A'],
    ['  ClassA <-right-* ClassB: < creates', '  ClassB *-right-> ClassA: > creates', '  ClassB <-right-* ClassA: < creates'],
    // no whitespace around the arrow
    ['A-->B', 'B <-- A', 'B --> A'],
    ['A->B: hi', 'B <- A: hi', 'B -> A: hi'],
    ['A..>B', 'B <.. A', 'B ..> A'],
    ['A.up.>B', 'B <.up. A', 'B .up.> A'],
    ['Foo-->order', 'order <-- Foo', 'order --> Foo'],
    ['Foo*--Bar', 'Bar --* Foo', 'Bar *-- Foo'],
    ['"Class A"-->"Class B"', '"Class B" <-- "Class A"', '"Class B" --> "Class A"'],
    // other kinds of element
    ['pkg.A --> pkg.B', 'pkg.B <-- pkg.A', 'pkg.B --> pkg.A'],
    ['A::x --> B::y : z', 'B::y <-- A::x : z', 'B::y --> A::x : z'],
    ['[First Part] --> (Use case)', '(Use case) <-- [First Part]', '(Use case) --> [First Part]'],
    ['顧客 --> 注文 : 行う', '注文 <-- 顧客 : 行う', '注文 --> 顧客 : 行う'],
    // labels: only a direction marker at either end is flipped
    ['A --> B : > uses', 'B <-- A : < uses', 'B --> A : > uses'],
    ['A --> B : uses >', 'B <-- A : uses <', 'B --> A : uses >'],
    ['A --> B: uses < ', 'B <-- A: uses > ', 'B --> A: uses < '],
    ['A --> B : List<String>', 'B <-- A : List<String>', 'B --> A : List<String>'],
    ['A --> B : > List<String>', 'B <-- A : < List<String>', 'B --> A : > List<String>'],
    ['A --> B : List<String> >', 'B <-- A : List<String> <', 'B --> A : List<String> >'],
    ['A --> B : a < b', 'B <-- A : a < b', 'B --> A : a < b'],
    ['A --> B <<use>> : x', 'B <-- A <<use>> : x', 'B --> A <<use>> : x'],
    ['A --> B #line:red : > x', 'B <-- A #line:red : < x', 'B --> A #line:red : > x'],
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
    for (const [input, reversed, swapped] of relations) {
        test(`reverse: ${input}`, () => {
            assert.strictEqual(reverseRelation(input), reversed);
        });
        test(`reverse is an involution: ${reversed}`, () => {
            assert.strictEqual(reverseRelation(reverseRelation(reversed)), reversed);
        });
        test(`swap: ${input}`, () => {
            assert.strictEqual(swapElements(input), swapped);
        });
    }

    for (const line of nonRelations) {
        test(`left unchanged: ${JSON.stringify(line)}`, () => {
            assert.strictEqual(reverseRelation(line), line);
            assert.strictEqual(swapElements(line), line);
        });
    }
});
