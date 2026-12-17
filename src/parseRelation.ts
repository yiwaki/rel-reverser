export interface Relation {
    indent: string;
    leftElm: string;
    leftMul: string;
    /** Arrow parts, left to right: `*` `-` `[#blue]` `-` `>` */
    leftHead: string;
    leftLine: string;
    modifier: string;
    rightLine: string;
    rightHead: string;
    rightMul: string;
    rightElm: string;
    /** Everything after the right element, including the `: label` */
    label: string;
}

const WORD = String.raw`[\p{L}\p{N}_$@]`;
const DIRECTION = '(?:left|right|up|down|le|ri|do|l|r|u|d)';

// "Class A", [Component], (Use case), :Actor:, pkg.Class, Map::key
// 区切りが明確なので、矢印との間に空白がなくても認識できる要素
const STRICT_ELEMENT = String.raw`"[^"]+"|\[[^\]"]+\]|\([^)"]+\)|:[^\s:"][^:"]*:|${WORD}+(?:(?:\.(?!${DIRECTION}\.)|::)${WORD}+)*`;
// 記号を含む要素 (矢印との間に空白が必要)
const LOOSE_ELEMENT = String.raw`[^\s"<>|{}:-]+(?:::[^\s"<>|{}:-]+)*`;

// o, x, 0 は単語の一部でない場合のみ矢印の端とみなす (A-->order など)
const SYMBOL = String.raw`[|{}<>#+^*?\\/]`;
const LEFT_HEAD = String.raw`(?:${SYMBOL}|(?<!${WORD})[ox0]){0,3}`;
const RIGHT_HEAD = String.raw`(?:${SYMBOL}|[ox0](?!${WORD})){0,3}`;

const LINE = '[-.=~]+';
const STYLE = String.raw`\[[^\]]*\]`;
const MODIFIER = `(?:${STYLE}|${DIRECTION})+`;

const RELATION = new RegExp(
    String.raw`^(?<indent>\s*)(?!['!])` + // コメントとプリプロセッサ行は対象外
    String.raw`(?<leftElm>${STRICT_ELEMENT}|${LOOSE_ELEMENT}(?=\s))` +
    String.raw`\s*(?<leftMul>"[^"]*")?\s*` +
    `(?<leftHead>${LEFT_HEAD})` +
    // 線は必須: -, -up-, -[#red]-, -[#red]> , <[#red]-
    `(?=${LINE}|${STYLE}${LINE})` +
    `(?<leftLine>(?:${LINE})?)` +
    `(?:(?<modifier>${MODIFIER})(?<rightLine>${LINE})|(?<style>${STYLE}))?` +
    `(?<rightHead>${RIGHT_HEAD})` +
    String.raw`\s*(?<rightMul>"[^"]*")?\s*` +
    String.raw`(?<rightElm>${STRICT_ELEMENT}|(?<=\s)${LOOSE_ELEMENT})` +
    String.raw`(?<label>(?:[\s:].*)?)$`,
    'u'
);

/** Parses a PlantUML relationship line; returns undefined for any other line. */
export function parseRelation(line: string): Relation | undefined {
    const g = line.match(RELATION)?.groups;
    if (!g) {
        return undefined;
    }

    const relation: Relation = {
        indent: g.indent,
        leftElm: g.leftElm,
        leftMul: g.leftMul ?? '',
        leftHead: g.leftHead,
        leftLine: g.leftLine,
        modifier: g.modifier ?? g.style ?? '',
        rightLine: g.rightLine ?? '',
        rightHead: g.rightHead,
        rightMul: g.rightMul ?? '',
        rightElm: g.rightElm,
        label: g.label,
    };

    const arrow = arrowOf(relation);
    // `count = 0` や `x += 1` は関係ではなく代入
    if (/^[^<>=]*=$/.test(arrow)) {
        return undefined;
    }
    // 1文字の線は空白で区切られている場合のみ (foo-bar や foo.bar() を除外)
    if (arrow.length === 1 && !line.includes(` ${arrow} `)) {
        return undefined;
    }
    return relation;
}

export function arrowOf(r: Relation): string {
    return r.leftHead + r.leftLine + r.modifier + r.rightLine + r.rightHead;
}

/** Rebuilds the line with the two elements, and their multiplicities, exchanged. */
export function formatSwapped(r: Relation, arrow: string, label: string): string {
    const parts = [r.rightElm, r.rightMul, arrow, r.leftMul, r.leftElm];
    return r.indent + parts.filter(part => part !== '').join(' ') + label;
}
