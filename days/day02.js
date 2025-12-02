export default function run(content) {
    let invalidIdsPartOne = [];
    let invalidIdsPartTwo = [];

    const ranges = content.split(',');
    ranges.forEach(range => {
        const [start, end] = range.split('-').map(num => parseInt(num, 10));
        for (let id = start; id <= end; id++) {
            const idStr = id.toString();
            const halfLength = Math.floor(idStr.length / 2);
            const firstHalf = idStr.slice(0, halfLength);
            const secondHalf = idStr.slice(halfLength);
            if (firstHalf === secondHalf) {
                invalidIdsPartOne.push(id);
            }

            for (let i = 1; i <= halfLength; i++) {
                const parts = idStr.match(new RegExp(`.{1,${i}}`, 'g'));
                const allEqual = parts.every(part => part === parts[0]);
                if (allEqual) {
                    invalidIdsPartTwo.push(id);
                    break;
                }
            }
        }
    });

    let resultPartOne = 0;
    invalidIdsPartOne.forEach(id => {
        resultPartOne += id;
    });

    let resultPartTwo = 0;
    invalidIdsPartTwo.forEach(id => {
        resultPartTwo += id;
    });
    return `Part one: ${resultPartOne}, Part two: ${resultPartTwo}`;
}