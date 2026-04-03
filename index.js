const minEl = document.getElementById("min");
const secEl = document.getElementById("sec");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

let interval = null;
let timeleft = 1500;



function getTimeFromDisplay() {

    const min = Number(minEl.textContent);
    const sec = Number(secEl.textContent);

    if (isNaN(min) || isNaN(sec)) return 1500;

    return min * 60 + sec;

}



function updatetimer() {

    const min = Math.floor(timeleft / 60);
    const sec = timeleft % 60;

    minEl.textContent = min.toString().padStart(2, "0");
    secEl.textContent = sec.toString().padStart(2, "0");

    flip(secEl);

    if (sec === 59) {
        flip(minEl);
    }

}



function flip(element) {

    element.parentElement.classList.remove("flip");

    void element.offsetWidth;

    element.parentElement.classList.add("flip");

}



function startclock() {

    if (interval) return;

    timeleft = getTimeFromDisplay();

    interval = setInterval(() => {

        timeleft--;

        updatetimer();

        if (timeleft <= 0) {

            clearInterval(interval);
            interval = null;

            alert("Time's Up");

        }

    }, 1000);

}



function pauseclock() {

    clearInterval(interval);
    interval = null;

}



function resetclock() {

    clearInterval(interval);
    interval = null;

    timeleft = 1500;

    updatetimer();

}



startBtn.addEventListener("click", startclock);
pauseBtn.addEventListener("click", pauseclock);
resetBtn.addEventListener("click", resetclock);



updatetimer();