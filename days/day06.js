// javascript
export default function run(content) {
    const lines = content.split('\n');
    const lineCount = lines.length - 1;
    const actions = lines[lines.length - 1].trim().split(/\s+/);

    // determine max token columns and max character columns
    let maxTokenColumns = 0;
    let maxCharColumns = 0;
    for (let lineIndex = 0; lineIndex < lineCount; lineIndex++) {
        const line = lines[lineIndex];
        const tokens = line.trim().split(/\s+/);
        if (tokens.length > maxTokenColumns) maxTokenColumns = tokens.length;
        if (line.length > maxCharColumns) maxCharColumns = line.length;
    }

    const sums = new Array(maxTokenColumns).fill(0);
    const prods = new Array(maxTokenColumns).fill(1);
    const seenToken = new Array(maxTokenColumns).fill(false);

    const digitColumns = new Array(maxCharColumns); // undefined = empty

    for (let lineIndex = 0; lineIndex < lineCount; lineIndex++) {
        const line = lines[lineIndex];

        const numbers = line.trim().split(/\s+/);
        for (let numberIndex = 0; numberIndex < numbers.length; numberIndex++) {
            const number = parseInt(numbers[numberIndex], 10);
            if (Number.isNaN(number)) continue;
            seenToken[numberIndex] = true;
            if (actions[numberIndex] === '+') sums[numberIndex] += number;
            else prods[numberIndex] *= number;
        }

        for (let characterIndex = 0; characterIndex < line.length; characterIndex++) {
            const characterCode = line.charCodeAt(characterIndex);
            if (characterCode >= 48 && characterCode <= 57) { // '0'..'9'
                const digit = characterCode - 48;
                const prev = digitColumns[characterIndex];
                digitColumns[characterIndex] = prev === undefined ? digit : prev * 10 + digit;
            }
        }
    }

    let partOneResult = 0;
    for (let j = 0; j < maxTokenColumns; j++) {
        if (!seenToken[j]) continue;
        if (actions[j] === '+') partOneResult += sums[j];
        else partOneResult += prods[j];
    }

    // compute part two result using same action mapping strategy as original
    let partTwoResult = 0;
    const newMultiples = [];
    let actionIndex = 0;
    for (let c = 0; c < digitColumns.length; c++) {
        const number = digitColumns[c];
        if (number === undefined) {
            actionIndex++;
            continue;
        }
        if (actions[actionIndex] === '+') {
            partTwoResult += number;
        } else {
            newMultiples[actionIndex] = (newMultiples[actionIndex] ?? 1) * number;
        }
    }
    for (let i = 0; i < newMultiples.length; i++) {
        if (newMultiples[i] !== undefined) partTwoResult += newMultiples[i];
    }

    return {
        textDay: function () {
            return `Part one: ${partOneResult} , Part two: ${partTwoResult}`;
        },
    };
}