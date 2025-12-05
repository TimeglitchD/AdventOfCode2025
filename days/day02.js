export default function run(content) {
    const parseRanges = (s) =>
        s
            .split(',')
            .map(r => r.trim())
            .filter(Boolean)
            .map(r => {
                const [a, b] = r.split('-').map(x => BigInt(x));
                return [a, b];
            });

    const mergeRanges = (ranges) => {
        if (ranges.length === 0) return [];
        ranges.sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
        const merged = [];
        for (const [s, e] of ranges) {
            if (merged.length === 0) merged.push([s, e]);
            else {
                const last = merged[merged.length - 1];
                if (s <= last[1] + 1n) {
                    if (e > last[1]) last[1] = e;
                } else merged.push([s, e]);
            }
        }
        return merged;
    };

    const pow10 = (n) => 10n ** BigInt(n);
    const ceilDiv = (a, b) => (a + b - 1n) / b;

    const ranges = parseRanges(content);
    const merged = mergeRanges(ranges);
    if (merged.length === 0) return 'Part one: 0, Part two: 0';

    const globalMin = merged[0][0];
    const globalMax = merged[merged.length - 1][1];

    // digit length bounds to consider
    const minLen = globalMin.toString().length;
    const maxLen = globalMax.toString().length;

    const foundPartOne = new Set();
    const foundPartTwo = new Set();

    for (let L = minLen; L <= maxLen; L++) {
        for (let d = 1; d <= Math.floor(L / 2); d++) {
            if (L % d !== 0) continue;
            const r = L / d;
            if (r < 2) continue;

            const baseMin = d === 1 ? 1n : pow10(d - 1);
            const baseMax = pow10(d) - 1n;

            const M = (pow10(L) - 1n) / (pow10(d) - 1n);

            for (const [rs, re] of merged) {
                const lenMin = pow10(L - 1);
                const lenMax = pow10(L) - 1n;
                const interStart = rs > lenMin ? rs : lenMin;
                const interEnd = re < lenMax ? re : lenMax;
                if (interStart > interEnd) continue;

                const bmin = ceilDiv(interStart, M);
                const bmax = interEnd / M;
                const startBase = bmin < baseMin ? baseMin : bmin;
                const endBase = bmax > baseMax ? baseMax : bmax;
                if (startBase > endBase) continue;

                for (let base = startBase; base <= endBase; base++) {
                    const num = base * M;
                    if (num < rs || num > re) continue;
                    const key = num.toString();
                    if (r === 2) foundPartOne.add(key);
                    foundPartTwo.add(key);
                }
            }
        }
    }

    let sumOne = 0n;
    for (const k of foundPartOne) sumOne += BigInt(k);
    let sumTwo = 0n;
    for (const k of foundPartTwo) sumTwo += BigInt(k);

    return {
        textDay: function () {
            return `Part one: ${sumOne.toString()}, Part two: ${sumTwo.toString()}`;
        }
    }
}