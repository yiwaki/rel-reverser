import { formatRelation, parseRelation } from './parseRelation';
import { mirrorArrow } from './reverseArrow';

export function reverseRelation(line: string): string {
    const relation = parseRelation(line);
    if (!relation) {
        return line;
    }

    // 矢印を反転し、クラス/エンティティを多重度ごと入れ替える
    const { leftElm, leftMul, rightElm, rightMul } = relation;
    return formatRelation({
        ...mirrorArrow(relation),
        leftElm: rightElm,
        leftMul: rightMul,
        rightMul: leftMul,
        rightElm: leftElm,
    });
}
