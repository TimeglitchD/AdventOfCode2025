export default function run(content) {
    const input = content.split('\n');
    const emptyLineIndex = input.indexOf('');

    const ranges = input.slice(0, emptyLineIndex);
    const ids = input.slice(emptyLineIndex + 1).map((v) => BigInt(v));

    const rangesArr = ranges.map(range => {
        const dash = range.indexOf('-');
        const start = BigInt(range.slice(0, dash));
        const end = BigInt(range.slice(dash + 1));
        return [start, end];
    });

    rangesArr.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));

    const merged = [];
    for (const [start, end] of rangesArr) {
        if (merged.length === 0) {
            merged.push([start, end]);
            continue;
        }
        const last = merged[merged.length - 1];
        if (start <= last[1] + 1n) {
            if (end > last[1]) last[1] = end;
        } else {
            merged.push([start, end]);
        }
    }

    let allFreshCount = 0n;
    for (const [start, end] of merged) {
        allFreshCount += (end - start + 1n);
    }

    const freshIds = new Set();
    const binarySearch = (id) => {
        let left = 0, right = merged.length - 1;
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            const [start, end] = merged[mid];
            if (start <= id && id <= end) return true;
            if (id < start) right = mid - 1;
            else left = mid + 1;
        }
        return false;
    };

    for (const id of ids) {
        if (binarySearch(id)) {
            freshIds.add(id);
        }
    }

    return {
        textDay: function () {
            return `Part one: ${freshIds.size}, Part two: ${allFreshCount.toString()}`;
        }
    }
}