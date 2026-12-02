const destinations = {
    eua: {
        button: document.getElementById("btn-eua"),
        name: "Nova York, EUA",
        timeZone: "America/New_York"
    },
    coreia: {
        button: document.getElementById("btn-coreia"),
        name: "Seul, Coreia do Sul",
        timeZone: "Asia/Seoul"
    }
};

const localClock = document.getElementById("relogio-local");
const destinationClock = document.getElementById("relogio-estrangeiro");
const destinationName = document.getElementById("nome-pais");
const differenceLabel = document.getElementById("diferenca-horas");
const localDate = document.getElementById("data-local");
const designButton = document.getElementById("btn-fonte");
const clockStyleIndexLabel = document.getElementById("clock-style-index");
const wallpaperButton = document.getElementById("btn-fundo");
const autoBgButton = document.getElementById("btn-auto-fundo");
const autoBgText = document.getElementById("auto-bg-text");
const clipNumber = document.getElementById("clip-number");
const background = document.querySelector(".background");
const backgroundVideo = document.getElementById("background-video");
const squadronLayer = document.getElementById("squadron-layer");
const audioBarsContainer = document.getElementById("audio-bars");
const audioDancersContainer = document.getElementById("audio-dancers");

const preferencesKey = "time-with-newjeans.preferences.v1";
const WALLPAPER_DEFAULTS_VERSION = 1;

function loadPreferences() {
    let serializedPreferences;

    try {
        serializedPreferences = window.localStorage.getItem(preferencesKey);
    } catch (error) {
        console.error("Could not load wallpaper preferences.", error);
        return {};
    }

    if (!serializedPreferences) {
        return {};
    }

    try {
        const preferences = JSON.parse(serializedPreferences);
        return preferences && typeof preferences === "object" && !Array.isArray(preferences)
            ? preferences
            : {};
    } catch (error) {
        console.error("Could not parse saved wallpaper preferences.", error);
        return {};
    }
}

const preferences = loadPreferences();

function savePreference(name, value) {
    preferences[name] = value;

    try {
        window.localStorage.setItem(preferencesKey, JSON.stringify(preferences));
    } catch (error) {
        console.error("Could not save wallpaper preferences.", error);
    }
}

if (preferences.wallpaperDefaultsVersion !== WALLPAPER_DEFAULTS_VERSION) {
    preferences.wallpaperIndex = 0;
    preferences.autoSlideEnabled = false;
    savePreference("wallpaperDefaultsVersion", WALLPAPER_DEFAULTS_VERSION);
}

let selectedDestination = null;

// Ilustracao vetorial do coelho NewJeans usada pelos modelos adicionais.
function getNewJeansBunnySVG(extraClass = "") {
    return `
        <svg class="${extraClass}" viewBox="0 0 132 126" fill="none" aria-hidden="true">
            <path d="M44 42 C48 16, 78 2, 92 10 C100 15, 84 34, 62 46 Z" fill="#f7fbff" stroke="#17275c" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M62 47 C82 28, 114 20, 123 30 C130 38, 108 58, 76 62 Z" fill="#f7fbff" stroke="#17275c" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M72 48 C88 35, 110 28, 117 34 C121 39, 104 52, 80 55 Z" fill="#17275c"/>
            <path d="M76 62 C88 72, 88 92, 74 104 C60 116, 36 116, 22 104 C12 96, 12 84, 18 76 C16 60, 28 46, 44 42" fill="#f7fbff" stroke="#17275c" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M24 62 Q29 59 33 61" stroke="#17275c" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M47 61 Q52 58 57 61" stroke="#17275c" stroke-width="2.6" stroke-linecap="round"/>
            <ellipse cx="29" cy="74" rx="5.6" ry="6.6" fill="#17275c"/>
            <path d="M27.4 72.4 C27.4 70.9, 29.5 70.9, 29.5 72.4 C29.5 70.9, 31.6 70.9, 31.6 72.4 C31.6 74.2, 29.5 75.6, 29.5 75.6 C29.5 75.6, 27.4 74.2, 27.4 72.4 Z" fill="#f7fbff"/>
            <path d="M23 71 L18 69 M23 75 L18 75" stroke="#17275c" stroke-width="2.3" stroke-linecap="round"/>
            <ellipse cx="52" cy="73" rx="6.2" ry="7.2" fill="#17275c"/>
            <path d="M50 71.2 C50 69.5, 52.3 69.5, 52.3 71.2 C52.3 69.5, 54.6 69.5, 54.6 71.2 C54.6 73.1, 52.3 74.6, 52.3 74.6 C52.3 74.6, 50 73.1, 50 71.2 Z" fill="#f7fbff"/>
            <path d="M58 70 L63 68 M58 74 L63 74" stroke="#17275c" stroke-width="2.3" stroke-linecap="round"/>
            <ellipse cx="36" cy="84" rx="3.5" ry="2.4" fill="#17275c"/>
            <path d="M29 88 Q33 92 36 88 Q40 92 44 88" stroke="#17275c" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            <path d="M32 90 Q36 97 40 90 Z" fill="#17275c"/>
            <path d="M16 86 L6 85 M17 91 L7 94" stroke="#17275c" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M64 84 L77 82 M64 89 L77 90" stroke="#17275c" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
    `;
}

function getPixelBunnySVG(extraClass = "") {
    return `
        <svg class="${extraClass}" viewBox="0 0 13 16" shape-rendering="crispEdges" aria-hidden="true">
            <path fill="#17275c" d="M2,0 h2 v1 h1 v4 h3 v-4 h1 v-1 h2 v1 h1 v5 h-1 v2 h1 v2 h1 v3 h-1 v2 h-2 v1 h-7 v-1 h-2 v-2 h-1 v-3 h1 v-2 h1 v-2 h-1 v-5 h1 z"/>
            <path fill="#f7fbff" d="M2,1 h2 v5 h-2 z M9,1 h2 v5 h-2 z M3,6 h7 v2 h1 v2 h1 v3 h-1 v1 h-1 v1 h-7 v-1 h-1 v-1 h-1 v-3 h1 v-2 h1 z"/>
            <path fill="#a9d7e8" d="M3,2 h1 v4 h-1 z M9,2 h1 v4 h-1 z M2,12 h1 v2 h7 v-2 h1 v1 h-1 v1 h-7 v-1 h-1 z"/>
            <path fill="#17275c" d="M4,9 h1 v2 h-1 z M8,9 h1 v2 h-1 z M6,11 h1 v1 h-1 z M5,12 h1 v1 h-1 z M7,12 h1 v1 h-1 z"/>
        </svg>
    `;
}

function getPixelHeartSVG(color) {
    return `
        <svg viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
            <path fill="#17275c" d="M1,0 h2 v1 h1 v-1 h2 v1 h1 v2 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-2 h1 z"/>
            <path fill="${color}" d="M1,1 h2 v1 h1 v-1 h2 v2 h-1 v1 h-1 v1 h-1 v-1 h-1 v-1 h-1 z"/>
        </svg>
    `;
}

const POWERPUFF_CHARACTER_IMAGES = [
    "Fundos/powerpuff/powerpuff-01.png",
    "Fundos/powerpuff/powerpuff-02.png",
    "Fundos/powerpuff/powerpuff-03.png",
    "Fundos/powerpuff/powerpuff-04.png",
    "Fundos/powerpuff/powerpuff-05.png"
];

const POWERPUFF_MEMBERS = [
    { name: "Minji", color: "#56b4f9", image: POWERPUFF_CHARACTER_IMAGES[0] },
    { name: "Haerin", color: "#7ce39b", image: POWERPUFF_CHARACTER_IMAGES[1] },
    { name: "Hanni", color: "#f598b4", image: POWERPUFF_CHARACTER_IMAGES[2] },
    { name: "Danielle", color: "#f7d560", image: POWERPUFF_CHARACTER_IMAGES[3] },
    { name: "Hyein", color: "#b79cff", image: POWERPUFF_CHARACTER_IMAGES[4] }
];
let cdEditionIndex = 0;
let cdEditionMinuteKey = null;

function launchPowerpuffSquadron() {
    const formationTops = ["20%", "30%", "40%", "30%", "20%"];
    const formationDelays = ["0ms", "90ms", "180ms", "90ms", "0ms"];

    POWERPUFF_MEMBERS.forEach((member, index) => {
        const flyer = document.createElement("div");
        flyer.className = "squadron-flyer";
        flyer.style.setProperty("--fly-top", formationTops[index]);
        flyer.style.setProperty("--fly-delay", formationDelays[index]);
        flyer.style.setProperty("--trail-color", member.color);

        const trail = document.createElement("span");
        trail.className = "squadron-flyer__trail";

        const image = document.createElement("img");
        image.src = member.image;
        image.alt = "";
        image.draggable = false;

        flyer.append(trail, image);
        squadronLayer.append(flyer);
        window.setTimeout(() => flyer.remove(), 1700);
    });
}

const clockStyles = [
    { id: "split-flap", name: "Y2K Split-Flap", className: "clock-style--split-flap" },
    { id: "bunny-capsule", name: "Bunny Capsule", className: "clock-style--bunny-capsule" },
    { id: "bunny-gadget", name: "Bunny Gadget", className: "clock-style--bunny-gadget" },
    { id: "bunny-cd", name: "Bunny CD", className: "clock-style--bunny-cd" },
    { id: "bunny-orbit", name: "Bunny Orbit", className: "clock-style--bunny-orbit" },
    { id: "pixel-bunny", name: "Pixel Arcade", className: "clock-style--pixel-bunny" },
    { id: "pixel-flight", name: "Powerpuff Flight", className: "clock-style--pixel-flight" },
    { id: "pixel-tama", name: "Pixel Tamagotchi", className: "clock-style--pixel-tama" }
];
let currentClockStyleIndex = 0;

function getTimeParts(date, timeZone) {
    const parts = new Intl.DateTimeFormat("pt-BR", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }).formatToParts(date);

    const map = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    return {
        hour: map.hour || "00",
        minute: map.minute || "00",
        second: map.second || "00"
    };
}

function renderClockElement(element, parts, styleId) {
    const hour = parts ? parts.hour : "--";
    const minute = parts ? parts.minute : "--";
    const second = parts ? parts.second : "--";

    if (styleId !== "split-flap") {
        delete element.dataset.prevHour;
        delete element.dataset.prevMinute;
        delete element.dataset.prevSecond;
    }

    if (styleId === "bunny-capsule") {
        element.innerHTML = `
            <span class="bunny-capsule__hour-wrap">
                ${getNewJeansBunnySVG("bunny-capsule__mascot")}
                <span class="clock-capsule__unit">${hour}</span>
            </span>
            <span class="clock-capsule__sep">:</span>
            <span class="clock-capsule__unit">${minute}</span>
            <span class="bunny-capsule__sec-pill">${second}</span>
        `;
    } else if (styleId === "bunny-gadget") {
        element.innerHTML = `
            <span class="bunny-gadget__badge">
                ${getNewJeansBunnySVG()}
            </span>
            <span class="bunny-gadget__main">${hour}:${minute}</span>
            <span class="bunny-gadget__side">
                <span class="bunny-gadget__tag">NJ·TIME</span>
                <span class="bunny-gadget__sec">${second}</span>
            </span>
        `;
    } else if (styleId === "split-flap") {
        const prevHour = element.dataset.prevHour;
        const prevMinute = element.dataset.prevMinute;
        const prevSecond = element.dataset.prevSecond;
        const flipHour = prevHour !== undefined && prevHour !== hour ? " is-flipping" : "";
        const flipMinute = prevMinute !== undefined && prevMinute !== minute ? " is-flipping" : "";
        const flipSecond = prevSecond !== undefined && prevSecond !== second ? " is-flipping" : "";

        element.innerHTML = `
            <span class="split-flap__hour-wrap">
                ${getNewJeansBunnySVG("split-flap__mascot")}
                <span class="split-flap__tile${flipHour}">${hour}</span>
            </span>
            <span class="clock-capsule__sep">:</span>
            <span class="split-flap__tile${flipMinute}">${minute}</span>
            <span class="clock-capsule__sep">:</span>
            <span class="split-flap__tile split-flap__tile--sec${flipSecond}">${second}</span>
        `;
        element.dataset.prevHour = hour;
        element.dataset.prevMinute = minute;
        element.dataset.prevSecond = second;
    } else if (styleId === "bunny-cd") {
        const isBunny = cdEditionIndex === -1;
        const member = isBunny ? null : POWERPUFF_MEMBERS[cdEditionIndex];
        const disc = element.querySelector(".bunny-cd__disc");
        if (!disc || disc.dataset.cdEdition !== String(cdEditionIndex)) {
            const coverArt = isBunny
                ? getNewJeansBunnySVG()
                : `<img src="${member.image}" alt="${member.name}">`;
            const versionLabel = isBunny ? "BUNNY VER. (CLIQUE)" : `${member.name} VER.`;
            const versionColor = isBunny ? "var(--ice)" : member.color;

            element.innerHTML = `
                <button class="bunny-cd__disc" type="button" data-cd-edition="${cdEditionIndex}" aria-label="Trocar edição do CD" title="Clique para alternar a edição do CD">
                    ${coverArt}
                </button>
                <span class="bunny-cd__info">
                    <span class="bunny-cd__time">
                        <span class="bunny-cd__hm">${hour}:${minute}</span>
                        <span class="bunny-cd__sec">:${second}</span>
                    </span>
                    <span class="bunny-cd__ver" style="color:${versionColor}">${versionLabel}</span>
                </span>
            `;

            element.querySelector(".bunny-cd__disc").addEventListener("click", () => {
                cdEditionIndex = cdEditionIndex >= POWERPUFF_MEMBERS.length - 1
                    ? -1
                    : cdEditionIndex + 1;
                updateClocks();
            });
        } else {
            element.querySelector(".bunny-cd__hm").textContent = `${hour}:${minute}`;
            element.querySelector(".bunny-cd__sec").textContent = `:${second}`;
        }
    } else if (styleId === "bunny-orbit") {
        const secNum = Number(second);
        const progress = Number.isFinite(secNum) ? (secNum / 59) * 100 : 0;
        element.innerHTML = `
            <span class="bunny-orbit__top">
                <span>${hour}:${minute}</span>
                <span class="bunny-orbit__sec-badge">${second}s</span>
            </span>
            <span class="bunny-orbit__track" style="--sec-progress: ${progress.toFixed(1)}%">
                <span class="bunny-orbit__fill"></span>
                ${getNewJeansBunnySVG("bunny-orbit__runner")}
            </span>
        `;
    } else if (styleId === "pixel-bunny") {
        element.innerHTML = `
            <span class="pixel-bunny__frame">
                ${getPixelBunnySVG("pixel-bunny__mascot")}
                <span class="pixel-bunny__digits">${hour}<span class="pixel-bunny__blink">:</span>${minute}</span>
                <span class="pixel-bunny__sec-box">${second}</span>
                <span class="pixel-bunny__hearts" aria-hidden="true">
                    <i style="background:#56b4f9"></i>
                    <i style="background:#f598b4"></i>
                    <i style="background:#f7d560"></i>
                    <i style="background:#7ce39b"></i>
                    <i style="background:#b79cff"></i>
                </span>
            </span>
        `;
    } else if (styleId === "pixel-flight") {
        const secNum = Number(second);
        const progress = Number.isFinite(secNum) ? (secNum / 59) * 100 : 0;
        const minuteNum = Number(minute);
        const characterIndex = Number.isInteger(minuteNum)
            ? minuteNum % POWERPUFF_CHARACTER_IMAGES.length
            : 0;
        const sky = element.querySelector(".pixel-flight__sky");

        if (!sky) {
            element.innerHTML = `
                <span class="pixel-flight__top">
                    <span class="pixel-flight__hm">${hour}<span class="pixel-bunny__blink">:</span>${minute}</span>
                    <span class="pixel-flight__sec">${second}</span>
                </span>
                <span class="pixel-flight__sky" style="--sec-progress: ${progress.toFixed(1)}%">
                    <span class="pixel-flight__trail">
                        <span style="background:#56b4f9"></span>
                        <span style="background:#f598b4"></span>
                        <span style="background:#f7d560"></span>
                        <span style="background:#7ce39b"></span>
                        <span style="background:#b79cff"></span>
                    </span>
                    <img class="pixel-flight__hero" src="${POWERPUFF_CHARACTER_IMAGES[characterIndex]}" data-character-index="${characterIndex}" alt="" aria-hidden="true" draggable="false">
                </span>
            `;
        } else {
            element.querySelector(".pixel-flight__hm").innerHTML =
                `${hour}<span class="pixel-bunny__blink">:</span>${minute}`;
            element.querySelector(".pixel-flight__sec").textContent = second;
            sky.style.setProperty("--sec-progress", `${progress.toFixed(1)}%`);

            const hero = element.querySelector(".pixel-flight__hero");
            if (hero.dataset.characterIndex !== String(characterIndex)) {
                hero.src = POWERPUFF_CHARACTER_IMAGES[characterIndex];
                hero.dataset.characterIndex = String(characterIndex);
            }
        }
    } else if (styleId === "pixel-tama") {
        const memberHearts = ["#56b4f9", "#f598b4", "#f7d560", "#7ce39b", "#b79cff"]
            .map((color) => getPixelHeartSVG(color))
            .join("");
        element.innerHTML = `
            <span class="pixel-tama__shell">
                <span class="pixel-tama__hud">
                    <span class="pixel-tama__tag">NJ·PET</span>
                    <span class="pixel-tama__hearts">${memberHearts}</span>
                </span>
                <span class="pixel-tama__screen">
                    ${getPixelBunnySVG("pixel-tama__buddy")}
                    <span class="pixel-tama__time">${hour}<span class="pixel-bunny__blink">:</span>${minute}</span>
                    <span class="pixel-tama__sec">${second}</span>
                </span>
            </span>
        `;
    } else {
        element.textContent = `${hour}:${minute}:${second}`;
    }
}

function applyClockStyle(index, save = true) {
    currentClockStyleIndex = index;
    const style = clockStyles[index];
    const allStyleClasses = clockStyles.map((item) => item.className).filter(Boolean);

    [localClock, destinationClock].forEach((clock) => {
        clock.classList.remove(...allStyleClasses);
        if (style.className) {
            clock.classList.add(style.className);
        }
    });

    clockStyleIndexLabel.textContent = String(index + 1).padStart(2, "0");

    if (save) {
        preferences.clockStyleIndex = index;
        savePreference("clockStyleId", style.id);
    }
    updateClocks();
}

function getTimeZoneOffset(date, timeZone) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
        hourCycle: "h23"
    }).formatToParts(date);
    const values = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
    const zonedTime = Date.UTC(
        values.year,
        values.month - 1,
        values.day,
        values.hour,
        values.minute,
        values.second
    );
    return Math.round((zonedTime - date.getTime()) / 60000);
}

function formatDifference(minutes) {
    if (minutes === 0) {
        return "Mesmo horário que o seu.";
    }

    const direction = minutes > 0 ? "à frente" : "atrás";
    const absoluteMinutes = Math.abs(minutes);
    const hours = Math.floor(absoluteMinutes / 60);
    const remainingMinutes = absoluteMinutes % 60;
    const timeDifference = remainingMinutes === 0
        ? `${hours} ${hours === 1 ? "hora" : "horas"}`
        : `${hours}h${String(remainingMinutes).padStart(2, "0")}`;

    return `${timeDifference} ${direction} do seu horário.`;
}

function updateClocks() {
    const now = new Date();
    const styleId = clockStyles[currentClockStyleIndex].id;
    const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const localTimeParts = getTimeParts(now, localZone);

    if (styleId === "bunny-cd") {
        const minuteKey = Math.floor(now.getTime() / 60000);
        if (minuteKey !== cdEditionMinuteKey) {
            cdEditionIndex = Number(localTimeParts.minute) % POWERPUFF_CHARACTER_IMAGES.length;
            cdEditionMinuteKey = minuteKey;
        }
    } else {
        cdEditionMinuteKey = null;
    }

    localClock.dateTime = now.toISOString();
    renderClockElement(localClock, localTimeParts, styleId);
    localDate.textContent = new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long"
    }).format(now);

    if (selectedDestination) {
        destinationClock.dateTime = now.toISOString();
        renderClockElement(destinationClock, getTimeParts(now, selectedDestination.timeZone), styleId);
        const difference = getTimeZoneOffset(now, selectedDestination.timeZone)
            - getTimeZoneOffset(now, localZone);
        differenceLabel.textContent = formatDifference(difference);
    } else {
        renderClockElement(destinationClock, null, styleId);
    }
}

function selectDestination(destinationKey, save = true) {
    const destination = destinations[destinationKey];
    selectedDestination = destination;
    destinationName.textContent = destination.name;

    for (const item of Object.values(destinations)) {
        item.button.setAttribute("aria-pressed", String(item === destination));
    }

    if (save) {
        savePreference("destination", destinationKey);
    }

    updateClocks();
}

for (const [key, destination] of Object.entries(destinations)) {
    destination.button.addEventListener("click", () => selectDestination(key));
}

designButton.addEventListener("click", () => {
    applyClockStyle((currentClockStyleIndex + 1) % clockStyles.length);
});

const STANDARD_WALLPAPER_OVERLAY = "linear-gradient(90deg, rgba(5, 16, 31, 0.56), rgba(10, 22, 38, 0.18) 54%, rgba(9, 20, 35, 0.4)), linear-gradient(0deg, rgba(8, 17, 31, 0.55), transparent 65%)";
const DITTO_WALLPAPER_OVERLAY = "linear-gradient(90deg, rgba(5, 16, 31, 0.54), rgba(10, 22, 38, 0.22) 54%, rgba(9, 20, 35, 0.42)), linear-gradient(0deg, rgba(8, 17, 31, 0.52), transparent 65%)";
const BRIGHT_WALLPAPER_OVERLAY = "linear-gradient(90deg, rgba(5, 16, 31, 0.48), rgba(10, 22, 38, 0.16) 54%, rgba(9, 20, 35, 0.36)), linear-gradient(0deg, rgba(8, 17, 31, 0.48), transparent 65%)";

const wallpapers = [
    {
        type: "video",
        src: "Fundos/How Sweet.webm",
        overlay: BRIGHT_WALLPAPER_OVERLAY
    },
    {
        type: "video",
        src: "Fundos/Ditto-2.webm",
        overlay: DITTO_WALLPAPER_OVERLAY
    },
    {
        src: "Fundos/newjeans 1.jpg",
        overlay: STANDARD_WALLPAPER_OVERLAY
    },
    {
        src: "Fundos/newjeans 2.jpg",
        overlay: STANDARD_WALLPAPER_OVERLAY
    },
    {
        src: "Fundos/newjeans 3.jpg",
        overlay: STANDARD_WALLPAPER_OVERLAY
    },
    {
        src: "Fundos/ditto-1.gif",
        overlay: DITTO_WALLPAPER_OVERLAY
    },
    {
        src: "Fundos/ditto-3.gif",
        overlay: DITTO_WALLPAPER_OVERLAY
    },
    {
        src: "Fundos/ditto-4.gif",
        overlay: DITTO_WALLPAPER_OVERLAY
    },
    {
        type: "video",
        src: "Fundos/ditto- 5.webm",
        overlay: DITTO_WALLPAPER_OVERLAY
    },
    {
        type: "video",
        src: "Fundos/ditto- 6.webm",
        overlay: DITTO_WALLPAPER_OVERLAY
    }
];

const savedWallpaperIndex = preferences.wallpaperIndex;
const savedAutoSlideEnabled = preferences.autoSlideEnabled;
let currentWallpaper = Number.isInteger(savedWallpaperIndex)
    && savedWallpaperIndex >= 0
    && savedWallpaperIndex < wallpapers.length
    ? savedWallpaperIndex
    : 0;
let autoSlideEnabled = typeof savedAutoSlideEnabled === "boolean" ? savedAutoSlideEnabled : true;
let autoSlideTimer = null;

function renderWallpaper(index) {
    const wallpaper = wallpapers[index];
    background.style.setProperty("--wallpaper-overlay", wallpaper.overlay);
    backgroundVideo.pause();
    backgroundVideo.onerror = null;

    if (wallpaper.type === "video") {
        background.classList.add("background--video");
        background.style.backgroundImage = "none";
        backgroundVideo.muted = true;
        backgroundVideo.src = wallpaper.src;
        backgroundVideo.onerror = () => {
            console.error(`Could not load wallpaper video "${wallpaper.src}".`, backgroundVideo.error);
        };
        backgroundVideo.load();

        const playRequest = backgroundVideo.play();
        if (playRequest && typeof playRequest.catch === "function") {
            playRequest.catch((error) => {
                console.error(`Could not play wallpaper video "${wallpaper.src}".`, error);
            });
        }
    } else {
        background.classList.remove("background--video");
        background.style.backgroundImage = `url("${wallpaper.src}")`;
        backgroundVideo.removeAttribute("src");
        backgroundVideo.load();
    }

    clipNumber.textContent = String(index + 1).padStart(2, "0");
}

function setWallpaper(nextIndex, withSquadron = false) {
    currentWallpaper = nextIndex;
    renderWallpaper(currentWallpaper);
    savePreference("wallpaperIndex", currentWallpaper);

    if (withSquadron) {
        launchPowerpuffSquadron();
    }
}

renderWallpaper(currentWallpaper);

function resetAutoSlideTimer() {
    window.clearInterval(autoSlideTimer);
    if (!autoSlideEnabled) {
        return;
    }

    autoSlideTimer = window.setInterval(() => {
        setWallpaper((currentWallpaper + 1) % wallpapers.length);
    }, 180000);
}

function updateAutoBgButton() {
    autoBgButton.setAttribute("aria-pressed", String(autoSlideEnabled));
    autoBgText.textContent = autoSlideEnabled ? "AUTO" : "FIXO";
}

updateAutoBgButton();
resetAutoSlideTimer();

autoBgButton.addEventListener("click", () => {
    autoSlideEnabled = !autoSlideEnabled;
    savePreference("autoSlideEnabled", autoSlideEnabled);
    updateAutoBgButton();
    resetAutoSlideTimer();
});

wallpaperButton.addEventListener("click", () => {
    setWallpaper((currentWallpaper + 1) % wallpapers.length, true);
    resetAutoSlideTimer();
});

// Visualizador híbrido: a onda do preview + influência do espectro real do áudio.
// Sem som, as barras ficam paradas em repouso.
const REST_HEIGHT = 14;           // altura (%) das barras em silêncio
const SOUND_THRESHOLD = 0.004;    // energia mínima para considerar que há som
const FOLLOW_VOLUME = true;       // true = a altura também acompanha o volume
const SPECTRUM_INFLUENCE = 0.45;  // 0 = só onda (igual ao preview) | 1 = onda totalmente guiada pelo espectro
const TREBLE_BOOST = 1.6;         // realça agudos (barras da direita), que costumam ser fracos

const audioBars = Array.from({ length: 32 }, () => {
    const bar = document.createElement("span");
    bar.className = "audio-visualizer__bar";
    audioBarsContainer.append(bar);
    return bar;
});

const audioDancers = POWERPUFF_MEMBERS.map((member) => {
    const dancer = document.createElement("img");
    dancer.className = "audio-dancer";
    dancer.src = member.image;
    dancer.alt = "";
    dancer.draggable = false;
    audioDancersContainer.append(dancer);
    return dancer;
});

const displayedAudioLevels = new Array(audioBars.length).fill(0);
const spectrumShare = new Array(audioBars.length).fill(0.5); // 0..1, nível relativo de cada barra
const audioWaveLevels = new Array(audioBars.length).fill(0);
let spectrumPeak = 0.05;
let tick = 0;
let hasSound = false;
let soundLevel = 1;
let audioSilenceTimer = null;

function updateAudioVisualizer(audioArray) {
    if (!audioArray || audioArray.length < 128) {
        hasSound = false;
        return;
    }

    let energy = 0;
    for (let i = 0; i < 64; i += 1) {
        energy += (audioArray[i] + audioArray[64 + i]) / 2;
    }
    energy /= 64;

    hasSound = Number.isFinite(energy) && energy > SOUND_THRESHOLD;
    soundLevel = Math.min(Math.sqrt(Math.max(energy - SOUND_THRESHOLD, 0) / 0.12), 1);

    window.clearTimeout(audioSilenceTimer);
    audioSilenceTimer = window.setTimeout(() => { hasSound = false; }, 300);

    if (!hasSound) {
        return;
    }

    // nível de cada barra (mesma suavização da versão por espectro)
    let framePeak = 0;
    for (let i = 0; i < audioBars.length; i += 1) {
        const first = i * 2;
        const left = (audioArray[first] + audioArray[first + 1]) / 2;
        const right = (audioArray[64 + first] + audioArray[65 + first]) / 2;
        const average = Math.max((left + right) / 2, 0);
        const boost = 1 + (i / (audioBars.length - 1)) * (TREBLE_BOOST - 1);
        const level = Math.min(Math.sqrt(Math.max(average - 0.008, 0) * 3.8) * boost, 1);
        const previous = displayedAudioLevels[i];
        displayedAudioLevels[i] = level > previous
            ? previous + (level - previous) * 0.65
            : previous * 0.84;
        framePeak = Math.max(framePeak, displayedAudioLevels[i]);
    }

    // normaliza pelo pico recente: evita que só os graves "ganhem" e deixa a linha uniforme
    spectrumPeak = Math.max(framePeak, spectrumPeak * 0.995, 0.05);
    for (let i = 0; i < audioBars.length; i += 1) {
        spectrumShare[i] = Math.min(displayedAudioLevels[i] / spectrumPeak, 1);
    }
}

function animateAudioBars() {
    if (hasSound) {
        tick += 0.22;
    }
    const gain = FOLLOW_VOLUME ? 0.35 + 0.65 * soundLevel : 1;
    audioBars.forEach((bar, i) => {
        let height = REST_HEIGHT;
        let waveLevel = 0;
        if (hasSound) {
            const wave = Math.abs(Math.sin(tick + i * 0.35) * Math.cos(tick * 0.6 - i * 0.15));
            const shaped = (1 - SPECTRUM_INFLUENCE) + SPECTRUM_INFLUENCE * spectrumShare[i];
            height = 10 + wave * 78 * shaped * gain;
            waveLevel = Math.max(0, Math.min((height - REST_HEIGHT) / (88 - REST_HEIGHT), 1));
        }
        bar.style.setProperty("--bar-height", `${height}%`);
        audioWaveLevels[i] = waveLevel;
    });

    audioDancers.forEach((dancer, index) => {
        if (!hasSound) {
            dancer.style.setProperty("--dancer-y", "4px");
            dancer.style.setProperty("--dancer-rot", "0deg");
            return;
        }

        const barIndex = Math.round(((index + 0.5) / audioDancers.length) * (audioBars.length - 1));
        const wave = audioWaveLevels[barIndex];
        const lift = -Math.round(wave * 18);
        const tilt = Math.round(Math.sin(tick * 1.1 + index) * 7 * wave);
        dancer.style.setProperty("--dancer-y", `${lift}px`);
        dancer.style.setProperty("--dancer-rot", `${tilt}deg`);
    });
}
animateAudioBars();
setInterval(animateAudioBars, 90);

const savedClockStyleId = preferences.clockStyleId;
const savedClockStyleIndex = Number.isInteger(preferences.clockStyleIndex)
    ? preferences.clockStyleIndex
    : -1;
const savedClockStyleIdIndex = clockStyles.findIndex((style) => style.id === savedClockStyleId);
let initialClockStyle = savedClockStyleIdIndex;

if (initialClockStyle < 0
    && savedClockStyleIndex >= 0
    && savedClockStyleIndex < clockStyles.length) {
    initialClockStyle = savedClockStyleIndex;
}

if (initialClockStyle < 0) {
    initialClockStyle = 0;
}

applyClockStyle(initialClockStyle, false);
if (savedClockStyleIdIndex < 0) {
    preferences.clockStyleIndex = initialClockStyle;
    savePreference("clockStyleId", clockStyles[initialClockStyle].id);
}

if (typeof preferences.destination === "string"
    && Object.prototype.hasOwnProperty.call(destinations, preferences.destination)) {
    selectDestination(preferences.destination, false);
}

updateClocks();
setInterval(updateClocks, 1000);

if (typeof window.wallpaperRegisterAudioListener === "function") {
    window.wallpaperRegisterAudioListener(updateAudioVisualizer);
}
