import { Relation, formatRelation, parseRelation } from './parseRelation';

const MIRRORED: { [key: string]: string } = {
    '{': '}', '}': '{',
    '<': '>', '>': '<'
};

// 記号の反転 (-->, <|--, }|-- など)
function mirror(symbols: string): string {
    return [...symbols].reverse().map(char => MIRRORED[char] ?? char).join('');
}

// ラベルの先頭か末尾にある方向記号 (": > label", ": label >") だけを反転する
// List<String> のようなラベル本文中の記号は対象外
function mirrorLabel(label: string): string {
    const match = label.match(/^(|.*?\s):(.*)$/u);
    if (!match) {
        return label;
    }

    const [, prefix, text] = match;
    const leading = /^(\s*)([<>])(?=\s|$)/;
    const trailing = /(\s)([<>])(?=\s*$)/;
    const marker = leading.test(text) ? leading : trailing;
    return `${prefix}:${text.replace(marker, (_, space, symbol) => space + mirror(symbol))}`;
}

/** Mirrors the arrow and the label's direction marker; elements and multiplicities stay put. */
export function mirrorArrow(r: Relation): Relation {
    return {
        ...r,
        leftHead: mirror(r.rightHead),
        leftLine: mirror(r.rightLine),
        // 方向やスタイル (up, [#blue] など) の文字列はそのまま残す
        modifier: r.modifier,
        rightLine: mirror(r.leftLine),
        rightHead: mirror(r.leftHead),
        label: mirrorLabel(r.label),
    };
}

export function reverseArrow(line: string): string {
    const relation = parseRelation(line);
    return relation ? formatRelation(mirrorArrow(relation)) : line;
}
