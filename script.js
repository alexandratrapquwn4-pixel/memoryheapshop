const products = [
    {
        id: 1,
        name: "Vintage Jeans",
        brand: "TRUE RELIGION",
        category: "vintage",
        type: "jeans",
        price: 7990,
        image: "images/jeans.jpg",
        size: "M",
        description: "Винтажные джинсы в стиле 2000-х. Подойдут для повседневных образов и эстетики Y2K."
    },
    {
        id: 2,
        name: "Vintage Bag",
        brand: "GUESS",
        category: "y2k",
        type: "bag",
        price: 5490,
        image: "images/bag.jpg",
        size: "One Size",
        description: "Винтажная сумка Guess. Компактная модель для повседневного использования."
    },
    {
        id: 3,
        name: "Vintage Hoodie",
        brand: "HOLLISTER",
        category: "model-off-duty",
        type: "hoodie",
        price: 4490,
        image: "images/hoodie.jpg",
        size: "M",
        description: "Уютная винтажная толстовка Hollister в стиле Model Off Duty."
    },
    {
        id: 4,
        name: "Archive Jeans",
        brand: "ROCK REVIVAL",
        category: "archive",
        type: "jeans",
        price: 9990,
        image: "images/jeans.jpg",
        size: "S",
        description: "Архивная модель джинсов Rock Revival."
    },
    {
        id: 5,
        name: "Vintage Top",
        brand: "VICTORIA'S SECRET",
        category: "y2k",
        type: "top",
        price: 3990,
        image: "images/hoodie.jpg",
        size: "S",
        description: "Винтажный топ в эстетике 2000-х."
    },
    {
        id: 6,
        name: "Archive Bag",
        brand: "GUCCI",
        category: "archive",
        type: "bag",
        price: 16990,
        image: "images/bag.jpg",
        size: "One Size",
        description: "Архивная сумка Gucci."
    }
];


// ==============================
// 🌸 ГАДАЛКА НА СТИЛЬ
// ==============================

const styleFortunes = [
    {
        name: "Y2K",
        image: "images/style-y2k.jpg",
        emoji: "🦋",
        description: "Эстетика 2000-х: яркие цвета, джинсы с низкой посадкой, розовые очки, блеск и глиттер. Зародился на рубеже 1999–2003 годов как отражение цифровой революции и поп-культуры того времени.",
        category: "y2k"
    },
    {
        name: "Vintage",
        image: "images/style-vintage.jpg",
        emoji: "🕰️",
        description: "Вещи с историей: кожаные куртки, джинсы, винтажные сумки и аксессуары 70–90-х годов. Эстетика, которая ценит качество, уникальность и дух прошлых десятилетий.",
        category: "vintage"
    },
    {
        name: "Archive",
        image: "images/style-archive.jpg",
        emoji: "📦",
        description: "Редкие архивные модели известных брендов: Gucci, Chanel, Balenciaga. Это не просто одежда — это коллекционные предметы моды, которые ценятся знатоками и инвесторами.",
        category: "archive"
    },
    {
        name: "Model Off Duty",
        image: "images/style-model.jpg",
        emoji: "👟",
        description: "Повседневный стиль моделей вне подиума: базовые топы, джинсы, худи, солнцезащитные очки и большие сумки. Стиль появился в 2010-х как реакция на гламур подиума.",
        category: "model-off-duty"
    },
    {
        name: "Grunge",
        image: "images/style-grunge.jpg",
        emoji: "🎸",
        description: "Бунтарская эстетика 90-х: тёмные тона, фланель, кожа, потертый деним и немного небрежности. Зародился в Сиэтле как стиль рок-музыкантов.",
        category: "vintage"
    },
    {
        name: "Coquette",
        image: "images/style-coquette.jpg",
        emoji: "🎀",
        description: "Романтичная эстетика: банты, кружево, нежные оттенки, платья и аксессуары. Стал популярным в TikTok в 2022 году как воплощение женственности и нежности.",
        category: "y2k"
    },
    {
        name: "Old Money",
        image: "images/style-oldmoney.jpg",
        emoji: "💎",
        description: "Стиль старой аристократии: кашемир, классические пальто, спокойные тона, качественные ткани. Эстетика сдержанной роскоши и элегантности.",
        category: "archive"
    }
];


function tellFortune() {
    const random = styleFortunes[Math.floor(Math.random() * styleFortunes.length)];
    const result = document.getElementById("fortune-result");

    result.innerHTML = `
        <div class="fortune-card">
            <div class="fortune-image">
                <img src="${random.image}" alt="${random.name}">
                <span class="fortune-emoji">${random.emoji}</span>
            </div>
            <div class="fortune-content">
                <p class="small-title">ТЕБЕ ПОДОЙДЁТ</p>
                <h3>${random.name}</h3>
                <p class="fortune-text">${random.description}</p>
                <a href="catalog.html?category=${random.category}" class="main-button">
                    Смотреть стиль
                </a>
            </div>
        </div>
    `;

    result.style.display = "block";
    result.scrollIntoView({ behavior: "smooth", block: "center" });
}


// ==============================
// 🎵 МУЗЫКА (ПЛЕЙЛИСТ ИЗ 3 ТРЕКОВ)
// ==============================

const playlist = [
    { name: "Трек 1", file: "music/background.mp3" },
    { name: "Трек 2", file: "music/background2.mp3" },
    { name: "Трек 3", file: "music/background3.mp3" }
];

let currentTrack = 0;
let musicPlaying = false;

function toggleMusic() {
    const music = document.getElementById("bg-music");
    const btn = document.getElementById("music-btn");

    if (!music) {
        alert("Аудио-элемент не найден!");
        return;
    }

    if (musicPlaying) {
        music.pause();
        btn.textContent = "🎵";
        btn.classList.remove("music-active");
        musicPlaying = false;
    } else {
        music.play();
        btn.textContent = "🔊";
        btn.classList.add("music-active");
        musicPlaying = true;
    }
}

function nextTrack() {
    const music = document.getElementById("bg-music");
    const source = document.getElementById("music-source");

    if (!music || !source) return;

    const wasPlaying = !music.paused;

    currentTrack = (currentTrack + 1) % playlist.length;
    source.src = playlist[currentTrack].file;

    music.load();

    if (wasPlaying) {
        music.play();
    }

    showTrackName(playlist[currentTrack].name);
}

function showTrackName(name) {
    const old = document.getElementById("track-notification");
    if (old) old.remove();

    const notif = document.createElement("div");
    notif.id = "track-notification";
    notif.textContent = "🎵 " + name;
    document.body.appendChild(notif);

    setTimeout(() => {
        notif.classList.add("show");
    }, 50);

    setTimeout(() => {
        notif.classList.remove("show");
        setTimeout(() => notif.remove(), 500);
    }, 2500);
}


// ==============================
// ♡ ИЗБРАННОЕ (лайки)
// ==============================

document.addEventListener("DOMContentLoaded", function () {
    const likeButtons = document.querySelectorAll(".like-button");

    likeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            button.classList.toggle("liked");

            if (button.classList.contains("liked")) {
                button.textContent = "♥";
            } else {
                button.textContent = "♡";
            }
        });
    });
});
/* ===== БЛЁСТКИ ЗА КУРСОРОМ ===== */
(function () {
    // на телефонах и при «уменьшить движение» блёсток нет
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const COLORS = ['#d17a80', '#e8b4b8', '#f5d0a9', '#c05c63', '#ffffff'];
    const SYMBOLS = ['✦', '✧', '♥', '✶'];
    let last = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - last < 35) return; // чтобы блёсток было не слишком много
        last = now;

        const s = document.createElement('span');
        s.className = 'sparkle';
        s.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        s.style.left = e.clientX + 'px';
        s.style.top = e.clientY + 'px';
        s.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        s.style.fontSize = (10 + Math.random() * 10) + 'px';
        s.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px');

        document.body.appendChild(s);
        setTimeout(() => s.remove(), 900);
    });
})();