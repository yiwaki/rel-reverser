import { formatSwapped, parseRelation } from './parseRelation';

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
function reverseLabel(label: string): string {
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

export function reverseRelation(line: string): string {
    const relation = parseRelation(line);
    if (!relation) {
        return line;
    }

    // 方向やスタイル (up, [#blue] など) の文字列はそのまま残す
    const { leftHead, leftLine, modifier, rightLine, rightHead, label } = relation;
    const arrow = mirror(rightHead) + mirror(rightLine) + modifier + mirror(leftLine) + mirror(leftHead);

    return formatSwapped(relation, arrow, reverseLabel(label));
}
