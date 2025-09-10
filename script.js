let startTime = 0;
let elapsedTime = 0;
let interval;
let running = false;

const timeDisplay = document.getElementById('time-display');
const lapsList = document.getElementById('laps');
let laps = [];

function formatTime(ms) {
    const milliseconds = ms % 1000;
    const totalSeconds = Math.floor(ms / 1000);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const hours = Math.floor(totalMinutes / 60);

    return (
        String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0') + '.' +
        String(milliseconds).padStart(3, '0')
    );
}

function updateDisplay() {
    timeDisplay.textContent = formatTime(elapsedTime);
}

function tick() {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
}

document.getElementById('start').addEventListener('click', () => {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        interval = setInterval(tick, 10);
        running = true;
    }
});

document.getElementById('pause').addEventListener('click', () => {
    if (running) {
        clearInterval(interval);
        running = false;
    }
});

document.getElementById('reset').addEventListener('click', () => {
    clearInterval(interval);
    running = false;
    elapsedTime = 0;
    laps = [];
    updateDisplay();
    lapsList.innerHTML = '';
});

document.getElementById('lap').addEventListener('click', () => {
    if (!running) return;
    const lapTime = elapsedTime;
    laps.push(lapTime);

    lapsList.innerHTML = '';
    const fastest = Math.min(...laps);
    const slowest = Math.max(...laps);

    laps.forEach((lap, index) => {
        const li = document.createElement('li');
        li.textContent = `Lap ${index + 1}`;
        const timeSpan = document.createElement('span');
        timeSpan.textContent = formatTime(lap);
        li.appendChild(timeSpan);

        if (lap === fastest) li.classList.add('fastest');
        if (lap === slowest) li.classList.add('slowest');

        lapsList.appendChild(li);
    });
});
