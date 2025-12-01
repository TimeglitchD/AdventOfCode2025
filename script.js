function days(){
    dayOne();
}

function dayOne() {
    addFileUpload(1, function(content){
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
    });

}

function addFileUpload(day, callback){
    const title = document.createElement('h2');
    const daysElement = document.getElementsByClassName('days')[0];
    const dayElement = document.createElement('div');
    const fileInput = document.createElement('input');
    const resultDiv = document.createElement('div');
    title.textContent = `Day ${day}`;
    dayElement.className = 'day';
    fileInput.id = 'file-input-day-' + day;
    fileInput.type = 'file';
    fileInput.accept = '.txt';

    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const content = e.target.result;
                const result = callback(content);
                // place result under the upload button
                resultDiv.textContent = `${result}`;

            };
            reader.readAsText(file);
        }
    });

    daysElement.appendChild(title);
    dayElement.appendChild(fileInput);
    dayElement.appendChild(resultDiv);
    daysElement.appendChild(dayElement);
}

document.addEventListener('DOMContentLoaded', days);