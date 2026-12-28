const FECHA_NAVIDAD_OBJETIVO = Date.UTC(2027, 11, 25, 6, 0, 0);

function activarBotonNavidad() {
    const boton5 = document.getElementById("botón5");
    if (!boton5) return;

    const strong = boton5.querySelector("strong");
    if (strong) {
        strong.textContent = "Sorpresa Disponible!";
    }

    boton5.classList.remove("sorpresa5");
    boton5.classList.add("sorpresa4", "active");

    boton5.onclick = function () {
        Swal.fire({
            title: "¡Tarán!",
            html: "🎄Mi Amor hoy tengo para ti un regalo súper 🌟mágico🎁 <br> Promete abrirlo con una sonrisa en tu linda carita Uyyyy✨",
            position: "center",
            background: "black",
            color: "white",
            confirmButtonText: "Continuar",
            confirmButtonColor: "purple",
            imageUrl: "img/2026.png",
            imageWidth: "250px",
            imageAlt: "mv",
            allowOutsideClick: false,
            customClass: {
                title: "titulo01"
            }
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = "https://mr-y-mrs-debail.github.io/Un_Cuento_DeMV/";
            }
        });
    };
}

function ponerContadorEnCero() {
    const ids = ["days", "hours", "minutes", "seconds"];
    ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = "0";
    });
}

let intervaloContador;
let lastDays, lastHours, lastMinutes, lastSeconds;

function startCountdown() {
    function tick() {
        const distance = FECHA_NAVIDAD_OBJETIVO - Date.now();

        if (distance <= 0) {
            ponerContadorEnCero();
            activarBotonNavidad();
            clearInterval(intervaloContador);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (days !== lastDays) {
            const dEl = document.getElementById("days");
            if (dEl) dEl.innerHTML = days;
            lastDays = days;
        }
        if (hours !== lastHours) {
            const hEl = document.getElementById("hours");
            if (hEl) hEl.innerHTML = hours;
            lastHours = hours;
        }
        if (minutes !== lastMinutes) {
            const mEl = document.getElementById("minutes");
            if (mEl) mEl.innerHTML = minutes;
            lastMinutes = minutes;
        }
        if (seconds !== lastSeconds) {
            const sEl = document.getElementById("seconds");
            if (sEl) sEl.innerHTML = seconds;
            lastSeconds = seconds;
        }
    }

    tick();
    intervaloContador = setInterval(tick, 1000);
}

startCountdown();

//Music <3 ----------------------------------------

class musicPlayer {
    constructor() {
        this.play = this.play.bind(this);
        this.playBtn = document.getElementById('play');
        this.playBtn.addEventListener('click', this.play);
        this.controlPanel = document.getElementById('control-panel');
        this.infoBar = document.getElementById('info');
        this.status = false;
    }

    play() {
        var audio = document.getElementById('Music'); 
        let controlPanelObj = this.controlPanel;
        let infoBarObj = this.infoBar;
        
        Array.from(controlPanelObj.classList).find(function(element){   
            return element !== "active" ? controlPanelObj.classList.add('active') : controlPanelObj.classList.remove('active');       
        });

        Array.from(infoBarObj.classList).find(function(element){
            return element !== "active" ? infoBarObj.classList.add('active') : infoBarObj.classList.remove('active');
        });

        this.status = !this.status;

        if (this.status) {
            audio.play();
            let progressBar = document.getElementById('progress-bar');
            let bar = progressBar.querySelector('.bar');
            let progressInterval = setInterval(() => {
                let audioDuration = audio.duration;
                let audioCurrentTime = audio.currentTime;
                let progressPercentage = (audioCurrentTime / audioDuration) * 100;
                bar.style.width = `${progressPercentage}%`;
                if (audioCurrentTime === audioDuration) {
                    clearInterval(progressInterval);
                }
            }, 1000);
        } else {
            audio.pause();
        }
    }
}

let player = new musicPlayer();
let nextBtn = document.querySelector('.next');
let prevBtn = document.querySelector('.prev');

nextBtn.addEventListener('click', function() {
    var audio = document.getElementById('Music');
    audio.currentTime += 10;
});

prevBtn.addEventListener('click', function() {
    var audio = document.getElementById('Music');
    audio.currentTime -= 10;
});