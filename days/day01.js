export default function run(content) {
    let position = 50;
    let previousPosition = 50;
    let timesFinalPositionAtZero = 0;
    let timesPassedZero = 0;

    const moves = content.split('\n');
    moves.forEach(move => {
        const direction = move.charAt(0);
        const distance = parseInt(move.slice(1), 10);

        // check how many times we pass and/or land on zero during the move
        for (let step = 1; step <= distance; step++) {
            if (direction === 'L') {
                previousPosition = position;
                position = (position - 1 + 100) % 100; // move left one step with wrap
            } else if (direction === 'R') {
                previousPosition = position;
                position = (position + 1) % 100; // move right one step with wrap
            }

            if (position === 0) {
                timesPassedZero += 1;
            }
        }

        if (position === 0) {
            timesFinalPositionAtZero += 1;
            timesPassedZero -= 1;

        }


    });
    return `Part one: ${timesFinalPositionAtZero}, Part two: ${timesPassedZero + timesFinalPositionAtZero}`;
}