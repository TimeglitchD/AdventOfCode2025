export default function run(content) {

    function maxSubsequence(bankDigits, turnOnAmount) {
        const bankLength = bankDigits.length;
        if (bankLength === 0) return '';
        if (bankLength <= turnOnAmount) return bankDigits.join('');
        const joltage = [];
        let toRemove = bankLength - turnOnAmount;
        for (let i = 0; i < bankLength; i++) {
            const digit = bankDigits[i];
            while (joltage.length > 0 && toRemove > 0 && joltage[joltage.length - 1] < digit) {
                joltage.pop();
                toRemove--;
            }
            joltage.push(digit);
        }

        return joltage.slice(0, turnOnAmount).join('');
    }

    const banks = content.split('\n');
    let resultPartOne = 0n;
    let resultPartTwo = 0n;

    for (const bank of banks) {
        const trimmedBank = bank.trim();
        if (trimmedBank === '') continue;
        const bankDigits = trimmedBank.split('');
        const best1 = maxSubsequence(bankDigits, 2);
        const best2 = maxSubsequence(bankDigits, 12);
        const value1 = best1 === '' ? 0n : BigInt(best1);
        const value2 = best2 === '' ? 0n : BigInt(best2);
        resultPartOne += value1;
        resultPartTwo += value2;
    }

    return {
        textDay: function () {
            return `Part one: ${resultPartOne}, Part two: ${resultPartTwo}`;
        }
    }
}