export default function run(content) {

    let prevAbs = 50;
    let timesFinalPositionAtZero = 0;
    let timesPassedZero = 0;

    const moves = content.split('\n').map(s => s.trim()).filter(Boolean);

    for (const move of moves) {
        const direction = move.charAt(0);
        const distance = parseInt(move.slice(1), 10);
        if ((direction !== 'L' && direction !== 'R') || Number.isNaN(distance) || distance === 0) continue;

        const delta = direction === 'R' ? distance : -distance;
        const newAbs = prevAbs + delta;

        let crossings = 0;
        if (delta > 0) {
            crossings = Math.floor(newAbs / 100) - Math.floor(prevAbs / 100);
        } else if (delta < 0) {
            crossings = Math.floor((prevAbs - 1) / 100) - Math.floor((newAbs - 1) / 100);
        }

        timesPassedZero += crossings;

        if (newAbs % 100 === 0) {
            timesFinalPositionAtZero += 1;
            timesPassedZero -= 1;
        }

        prevAbs = newAbs;
    }

    return {
        textDay: function(){
        return `Part one: ${timesFinalPositionAtZero}, Part two: ${timesPassedZero + timesFinalPositionAtZero}`;
        }
    }

}