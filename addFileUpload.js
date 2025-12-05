export default function addFileUpload(day, callback){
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
                if(result === null || typeof result !== "object"){
                    return;
                }
                const animateButton = document.createElement('button');
                const animateDiv = document.createElement('div');
                if (typeof result.animateDay === 'function') {
                    animateButton.textContent = 'Animate';
                    animateButton.onclick = () => {
                        animateDiv.innerHTML = '';
                        result.animateDay(animateDiv);
                    }
                    resultDiv.appendChild(animateButton);
                }
                resultDiv.innerHTML = '';
                resultDiv.textContent = `${result.textDay()}`;
                resultDiv.appendChild(animateDiv);
                // place result under the upload button

            };
            reader.readAsText(file);
        }
    });

    daysElement.appendChild(title);
    dayElement.appendChild(fileInput);
    dayElement.appendChild(resultDiv);
    daysElement.appendChild(dayElement);
}

