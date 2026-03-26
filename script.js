const startTimer = document.querySelector('.start__timer');
const manageTimer = document.querySelector('.manage__timer');
const resultTimer = document.querySelector('.result__timer');
const inputSection = document.querySelectorAll('.section input');
let timeFalse = document.querySelector('.time__false');
const initialTime = document.querySelector('.timing');
let time = document.querySelector('#time');
const audio = document.querySelector('#audio');
let T_h = 0, T_min = 0, T_sec = 1;
let T_timer, timer, totalTime, remainingTime, h, min, sec;

function start() {
    manageTimer.style = 'display: none;';
    resultTimer.style = 'display: none;';
    startTimer.style = 'display: flex;';
    if (!audio.paused) {
        audio.pause();
    }
}

function manage() {
    manageTimer.style = 'display: flex;';
    resultTimer.style = 'display: none;';
    startTimer.style = 'display: none;';
}

function result() {
    manageTimer.style = 'display: none;';
    resultTimer.style = 'display: flex;';
    startTimer.style = 'display: none;';

    time__elapsed();

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }

    audio.addEventListener('ended', () => {
        audio.currentTime = 0;
        audio.play();
    });
}

inputSection.forEach((input, index) => {

    input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '');

        if (input.value.length === 2) {
            if (index < inputSection.length - 1) {
                inputSection[index + 1].focus();
            }
        }
    });


    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && input.value === '') {
            if (index > 0) {
                inputSection[index - 1].focus();
            }
        }
    });

});

function validateInput() {
    let isEmpty = true;

    inputSection.forEach(input => {
        if (input.value.trim() !== '' && input.value !== '00' && input.value !== '0') {
            isEmpty = false;
        }
    });

    if (isEmpty) {
        alert('Entrez des valeurs !');
        return;
    }

    manage();
    return true;

};

function start__timer() {
    if (!validateInput()) return;

    h = parseInt(document.querySelector('#h').value) || 0;
    min = parseInt(document.querySelector('#min').value) || 0;
    sec = parseInt(document.querySelector('#sec').value) || 0;
    initialTime.textContent = document.querySelector('#h').value.padStart(2, '0') + ':' + document.querySelector('#min').value.padStart(2, '0') + ':' + document.querySelector('#sec').value.padStart(2, '0');


    totalTime = (h * 3600) + (min * 60) + sec;
    remainingTime = totalTime;

    go__circle();
    beginning();


    go__time();
}

function stop__timer() {
    clearInterval(timer);
    timer = false;

    document.querySelector('.stop').style.display = 'none';
    document.querySelector('.continue').style.display = 'block';
}

function go__time() {
    timer = setInterval(() => {
        remainingTime--;

        if (remainingTime <= 0) {
            clearInterval(timer);
            timer = false;
            result();
        }

        go__circle();
        beginning();

    }, 1000);
}

function continue__timer() {
    go__time();

    document.querySelector('.stop').style.display = 'block';
    document.querySelector('.continue').style.display = 'none';
}

function getTimer(rest) {

    const restH = String(Math.floor(rest / 3600)).padStart(2, '0');
    const restMin = String(Math.floor((rest % 3600) / 60)).padStart(2, '0');
    const restSec = String(rest % 60).padStart(2, '0');
    return `${restH}:${restMin}:${restSec}`;

}

function go__circle() {

    if (totalTime === 0) return;

    let progressCircle = (remainingTime / totalTime) * 100;


    document.querySelector('.circle').style.background = `conic-gradient(#9D5F2C 0% ${progressCircle}%, transparent ${progressCircle}% 100%)`;
}

function beginning() {
    time.textContent = getTimer(remainingTime);
}

function back__timer() {
    clearInterval(timer);
    timer = false;

    clearInterval(T_timer);
    T_timer = false;
    T_h = 0, T_min = 0, T_sec = 1;

    start();
}

function time__elapsed() {
    if (!T_timer) {
        T_timer = setInterval(debut, 1000);
    }
}

function debut() {
    timeFalse.innerHTML = getTimerFalse();

    T_sec++;

    if (T_sec > 60) {
        T_sec = 1;
        T_min++
    }

    if (T_min > 60) {
        T_min = 0;
        T_h++
    }
}

function getTimerFalse() {
    return '-' + (T_h < 10 ? '0' + T_h : T_h) + ':' + (T_min < 10 ? '0' + T_min : T_min) + ':' + (T_sec < 10 ? '0' + T_sec : T_sec);
}


start();