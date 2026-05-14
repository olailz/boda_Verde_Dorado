let player;
let isPlaying = false;

function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0', width: '0', 
        videoId: '6p8L4nLBCdI', 
        playerVars: { 
            'autoplay': 0, 
            'loop': 1, 
            'playlist': '6p8L4nLBCdI',
            'controls': 0
        },
        events: {
            'onReady': () => { console.log("Audio Ready"); }
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const btnOpen = document.getElementById('btnOpen');
    const hero = document.getElementById('hero');
    const mainContent = document.getElementById('main-content');
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');

    btnOpen.addEventListener('click', () => {
        hero.classList.add('hide');
        mainContent.classList.remove('hidden');
        musicBtn.classList.remove('hidden');
        
        if (player && player.playVideo) {
            player.playVideo();
            isPlaying = true;
            musicIcon.classList.add('fa-spin'); // Efecto opcional
        }

        window.scrollTo(0, 0);
        setTimeout(revealOnScroll, 500);
    });

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            player.pauseVideo();
            musicIcon.classList.remove('fa-spin');
            musicIcon.className = "fa-solid fa-play"; // Cambia icono a play
        } else {
            player.playVideo();
            musicIcon.classList.add('fa-spin');
            musicIcon.className = "fa-solid fa-music"; // Cambia icono a música
        }
        isPlaying = !isPlaying;
    });

    function revealOnScroll() {
        const reveals = document.querySelectorAll('.scroll-reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - 100) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);

    // Cuenta regresiva
    const targetDate = new Date("Aug 16, 2026 18:00:00").getTime();
    setInterval(() => {
        const now = new Date().getTime();
        const diff = targetDate - now;
        if (diff > 0) {
            document.getElementById("days").innerText = Math.floor(diff / 86400000).toString().padStart(2, '0');
            document.getElementById("hours").innerText = Math.floor((diff % 86400000) / 3600000).toString().padStart(2, '0');
            document.getElementById("minutes").innerText = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
            document.getElementById("seconds").innerText = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
        }
    }, 1000);
});