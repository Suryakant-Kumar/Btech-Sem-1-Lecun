let seconds = 0;
let min = 0;
let hrs = 0;
let id = null;
const timeElementSec = document.getElementById("time-sec")
const timeElementMin = document.getElementById("time-min")
const timeElementHrs = document.getElementById("time-hrs")
function displayTime() {
    if (seconds == 60) {
        min++;
        if (min == 60) {
            min = 0;
            timeElementMin.innerText = `0${min}`;
            hrs++;
            if (hrs < 10) {
                timeElementHrs.innerText = `0${hrs}`;
            } else {
                timeElementHrs.innerHTML = hrs;
            }
        }
        if (min < 10) {
            timeElementMin.innerText = `0${min}`;
        } else {
            timeElementMin.innerHTML = min;
        }
        seconds = 0;
    }
    if (seconds < 10) {
        timeElementSec.innerText = `0${seconds}`;
    } else {
        timeElementSec.innerHTML = seconds;
    }
    seconds++;
}
function handleStart() {
    id = setInterval(displayTime, 1000);
}
function handleStop() {
    clearInterval(id);
}
function handleReset() {
    seconds = "00";
    timeElementSec.innerText = seconds;
    min = "00";
    timeElementMin.innerText = seconds;
    hrs = "00";
    timeElementHrs.innerText = seconds;
    clearInterval(id);
}
