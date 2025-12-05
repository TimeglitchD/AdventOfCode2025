export default function run(content) {

    const rows = content.replace(/\r/g, '').split('\n');
    const grid = rows.map(row => row.split(''));
    const rowCount = grid.length;

    let resultPartTwo = 0;

    const countNeighbors = (rowIndex, cellIndex) => {
        let count = 0;
        for (let yOffset = -1; yOffset <= 1; yOffset++) {
            const neighborRowIndex = rowIndex + yOffset;
            if (neighborRowIndex < 0 || neighborRowIndex >= rowCount) continue;
            for (let xOffset = -1; xOffset <= 1; xOffset++) {
                if (yOffset === 0 && xOffset === 0) continue;
                const neighborCellIndex = cellIndex + xOffset;
                if (neighborCellIndex < 0 || neighborCellIndex >= grid[neighborRowIndex].length) continue;
                if (grid[neighborRowIndex][neighborCellIndex] === '@') count++;
            }
        }
        return count;
    };

    const removalQueue = [];
    for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
        for (let cellIndex = 0; cellIndex < grid[rowIndex].length; cellIndex++) {
            if (grid[rowIndex][cellIndex] === '@' && countNeighbors(rowIndex, cellIndex) < 4) {
                removalQueue.push([rowIndex, cellIndex]);
            }
        }
    }

    let resultPartOne = removalQueue.length;

    // Print first iteration snapshot with 'x' for initial removals
    if (resultPartOne > 0) {
        const firstIterationSnapshot = grid.map(row => row.slice());
        for (const [rowIndex, cellIndex] of removalQueue) {
            firstIterationSnapshot[rowIndex][cellIndex] = 'x';
        }
        console.log(firstIterationSnapshot.map(row => row.join('')).join('\n'));
    } else {
        console.log(grid.map(row => row.join('')).join('\n'));
    }

    let queueIndex = 0;
    while (queueIndex < removalQueue.length) {
        const [rowIndex, cellIndex] = removalQueue[queueIndex++];
        if (grid[rowIndex][cellIndex] !== '@') continue;

        grid[rowIndex][cellIndex] = '.';
        resultPartTwo++;

        for (let yOffset = -1; yOffset <= 1; yOffset++) {
            const neighborRowIndex = rowIndex + yOffset;
            if (neighborRowIndex < 0 || neighborRowIndex >= rowCount) continue;
            for (let xOffset = -1; xOffset <= 1; xOffset++) {
                if (yOffset === 0 && xOffset === 0) continue;
                const neighborCellIndex = cellIndex + xOffset;
                if (neighborCellIndex < 0 || neighborCellIndex >= grid[neighborRowIndex].length) continue;
                if (grid[neighborRowIndex][neighborCellIndex] === '@' && countNeighbors(neighborRowIndex, neighborCellIndex) < 4) {
                    removalQueue.push([neighborRowIndex, neighborCellIndex]);
                }
            }
        }
    }

    // Print the final grid
    console.log(grid.map(row => row.join('')).join('\n'));

    return {
        textDay: function () {
            return `Part one: ${resultPartOne}, Part two: ${resultPartTwo}, (open console to see grid snapshots)`;
        }
    }
}