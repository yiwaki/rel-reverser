import { arrowOf, formatSwapped, parseRelation } from './parseRelation';

export function swapElements(line: string): string {
    const relation = parseRelation(line);
    if (!relation) {
        return line;
    }

    // 矢印もラベルも一切加工せず、クラス/エンティティを多重度ごとスワップ
    return formatSwapped(relation, arrowOf(relation), relation.label);
}
