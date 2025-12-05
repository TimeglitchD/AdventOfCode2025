import addFileUpload from './addFileUpload.js';

async function days() {
    let day = 1;
    let endDay = 5;
    let dayModule;
    while (day <= endDay) {
        try {
            dayModule = await import(`./days/day${String(day).padStart(2, '0')}.js`);
            if(typeof dayModule.default === 'function') {
                addFileUpload(day, dayModule.default);
            }
            day += 1;
        } catch (e) {
            break;
        }
    }
}

document.addEventListener('DOMContentLoaded', days);