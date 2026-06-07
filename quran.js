const SURAHS = [
  { number: 1,   arabic: "الفَاتِحَة",        name: "Al-Fatihah",        verses: 7,   type: "Meccan" },
  { number: 2,   arabic: "البَقَرة",           name: "Al-Baqarah",        verses: 286, type: "Madinan" },
  { number: 3,   arabic: "آل عِمران",          name: "Ali 'Imran",        verses: 200, type: "Madinan" },
  { number: 4,   arabic: "النِّسَاء",          name: "An-Nisa",           verses: 176, type: "Madinan" },
  { number: 5,   arabic: "المَائِدَة",         name: "Al-Ma'idah",        verses: 120, type: "Madinan" },
  { number: 6,   arabic: "الأنْعَام",          name: "Al-An'am",          verses: 165, type: "Meccan" },
  { number: 7,   arabic: "الأعْرَاف",          name: "Al-A'raf",          verses: 206, type: "Meccan" },
  { number: 8,   arabic: "الأنفَال",           name: "Al-Anfal",          verses: 75,  type: "Madinan" },
  { number: 9,   arabic: "التَّوبَة",          name: "At-Tawbah",         verses: 129, type: "Madinan" },
  { number: 10,  arabic: "يُونس",              name: "Yunus",             verses: 109, type: "Meccan" },
  { number: 11,  arabic: "هُود",               name: "Hud",               verses: 123, type: "Meccan" },
  { number: 12,  arabic: "يُوسُف",             name: "Yusuf",             verses: 111, type: "Meccan" },
  { number: 13,  arabic: "الرَّعْد",           name: "Ar-Ra'd",           verses: 43,  type: "Madinan" },
  { number: 14,  arabic: "إبْرَاهِيم",         name: "Ibrahim",           verses: 52,  type: "Meccan" },
  { number: 15,  arabic: "الحِجْر",            name: "Al-Hijr",           verses: 99,  type: "Meccan" },
  { number: 16,  arabic: "النَّحْل",           name: "An-Nahl",           verses: 128, type: "Meccan" },
  { number: 17,  arabic: "الإسْرَاء",          name: "Al-Isra",           verses: 111, type: "Meccan" },
  { number: 18,  arabic: "الكَهْف",            name: "Al-Kahf",           verses: 110, type: "Meccan" },
  { number: 19,  arabic: "مَرْيَم",            name: "Maryam",            verses: 98,  type: "Meccan" },
  { number: 20,  arabic: "طه",                 name: "Ta-Ha",             verses: 135, type: "Meccan" },
  { number: 21,  arabic: "الأنبِيَاء",         name: "Al-Anbiya",         verses: 112, type: "Meccan" },
  { number: 22,  arabic: "الحَج",              name: "Al-Hajj",           verses: 78,  type: "Madinan" },
  { number: 23,  arabic: "المُؤمِنُون",        name: "Al-Mu'minun",       verses: 118, type: "Meccan" },
  { number: 24,  arabic: "النُّور",            name: "An-Nur",            verses: 64,  type: "Madinan" },
  { number: 25,  arabic: "الفُرقَان",          name: "Al-Furqan",         verses: 77,  type: "Meccan" },
  { number: 26,  arabic: "الشُّعَرَاء",        name: "Ash-Shu'ara",       verses: 227, type: "Meccan" },
  { number: 27,  arabic: "النَّمْل",           name: "An-Naml",           verses: 93,  type: "Meccan" },
  { number: 28,  arabic: "القَصَص",            name: "Al-Qasas",          verses: 88,  type: "Meccan" },
  { number: 29,  arabic: "العَنكَبُوت",        name: "Al-'Ankabut",       verses: 69,  type: "Meccan" },
  { number: 30,  arabic: "الرُّوم",            name: "Ar-Rum",            verses: 60,  type: "Meccan" },
  { number: 31,  arabic: "لُقمَان",            name: "Luqman",            verses: 34,  type: "Meccan" },
  { number: 32,  arabic: "السَّجدَة",          name: "As-Sajdah",         verses: 30,  type: "Meccan" },
  { number: 33,  arabic: "الأحزَاب",           name: "Al-Ahzab",          verses: 73,  type: "Madinan" },
  { number: 34,  arabic: "سَبَأ",              name: "Saba",              verses: 54,  type: "Meccan" },
  { number: 35,  arabic: "فَاطِر",             name: "Fatir",             verses: 45,  type: "Meccan" },
  { number: 36,  arabic: "يس",                 name: "Ya-Sin",            verses: 83,  type: "Meccan" },
  { number: 37,  arabic: "الصَّافَّات",        name: "As-Saffat",         verses: 182, type: "Meccan" },
  { number: 38,  arabic: "ص",                  name: "Sad",               verses: 88,  type: "Meccan" },
  { number: 39,  arabic: "الزُّمَر",           name: "Az-Zumar",          verses: 75,  type: "Meccan" },
  { number: 40,  arabic: "غَافِر",             name: "Ghafir",            verses: 85,  type: "Meccan" },
  { number: 41,  arabic: "فُصِّلَت",           name: "Fussilat",          verses: 54,  type: "Meccan" },
  { number: 42,  arabic: "الشُّورَى",          name: "Ash-Shura",         verses: 53,  type: "Meccan" },
  { number: 43,  arabic: "الزُّخْرُف",         name: "Az-Zukhruf",        verses: 89,  type: "Meccan" },
  { number: 44,  arabic: "الدُّخَان",          name: "Ad-Dukhan",         verses: 59,  type: "Meccan" },
  { number: 45,  arabic: "الجَاثِيَة",         name: "Al-Jathiyah",       verses: 37,  type: "Meccan" },
  { number: 46,  arabic: "الأحقَاف",           name: "Al-Ahqaf",          verses: 35,  type: "Meccan" },
  { number: 47,  arabic: "مُحَمَّد",           name: "Muhammad",          verses: 38,  type: "Madinan" },
  { number: 48,  arabic: "الفَتْح",            name: "Al-Fath",           verses: 29,  type: "Madinan" },
  { number: 49,  arabic: "الحُجُرَات",         name: "Al-Hujurat",        verses: 18,  type: "Madinan" },
  { number: 50,  arabic: "ق",                  name: "Qaf",               verses: 45,  type: "Meccan" },
  { number: 51,  arabic: "الذَّارِيَات",       name: "Adh-Dhariyat",      verses: 60,  type: "Meccan" },
  { number: 52,  arabic: "الطُّور",            name: "At-Tur",            verses: 49,  type: "Meccan" },
  { number: 53,  arabic: "النَّجْم",           name: "An-Najm",           verses: 62,  type: "Meccan" },
  { number: 54,  arabic: "القَمَر",            name: "Al-Qamar",          verses: 55,  type: "Meccan" },
  { number: 55,  arabic: "الرَّحمَن",          name: "Ar-Rahman",         verses: 78,  type: "Madinan" },
  { number: 56,  arabic: "الوَاقِعَة",         name: "Al-Waqi'ah",        verses: 96,  type: "Meccan" },
  { number: 57,  arabic: "الحَدِيد",           name: "Al-Hadid",          verses: 29,  type: "Madinan" },
  { number: 58,  arabic: "المُجَادَلَة",       name: "Al-Mujadila",       verses: 22,  type: "Madinan" },
  { number: 59,  arabic: "الحَشْر",            name: "Al-Hashr",          verses: 24,  type: "Madinan" },
  { number: 60,  arabic: "المُمْتَحَنَة",      name: "Al-Mumtahanah",     verses: 13,  type: "Madinan" },
  { number: 61,  arabic: "الصَّف",             name: "As-Saf",            verses: 14,  type: "Madinan" },
  { number: 62,  arabic: "الجُمُعَة",          name: "Al-Jumu'ah",        verses: 11,  type: "Madinan" },
  { number: 63,  arabic: "المُنَافِقُون",      name: "Al-Munafiqun",      verses: 11,  type: "Madinan" },
  { number: 64,  arabic: "التَّغَابُن",        name: "At-Taghabun",       verses: 18,  type: "Madinan" },
  { number: 65,  arabic: "الطَّلَاق",          name: "At-Talaq",          verses: 12,  type: "Madinan" },
  { number: 66,  arabic: "التَّحْرِيم",        name: "At-Tahrim",         verses: 12,  type: "Madinan" },
  { number: 67,  arabic: "المُلْك",            name: "Al-Mulk",           verses: 30,  type: "Meccan" },
  { number: 68,  arabic: "القَلَم",            name: "Al-Qalam",          verses: 52,  type: "Meccan" },
  { number: 69,  arabic: "الحَاقَّة",          name: "Al-Haqqah",         verses: 52,  type: "Meccan" },
  { number: 70,  arabic: "المَعَارِج",         name: "Al-Ma'arij",        verses: 44,  type: "Meccan" },
  { number: 71,  arabic: "نُوح",               name: "Nuh",               verses: 28,  type: "Meccan" },
  { number: 72,  arabic: "الجِن",              name: "Al-Jinn",           verses: 28,  type: "Meccan" },
  { number: 73,  arabic: "المُزَّمِّل",        name: "Al-Muzzammil",      verses: 20,  type: "Meccan" },
  { number: 74,  arabic: "المُدَّثِّر",        name: "Al-Muddaththir",    verses: 56,  type: "Meccan" },
  { number: 75,  arabic: "القِيَامَة",         name: "Al-Qiyamah",        verses: 40,  type: "Meccan" },
  { number: 76,  arabic: "الإنسَان",           name: "Al-Insan",          verses: 31,  type: "Madinan" },
  { number: 77,  arabic: "المُرسَلَات",        name: "Al-Mursalat",       verses: 50,  type: "Meccan" },
  { number: 78,  arabic: "النَّبَأ",           name: "An-Naba",           verses: 40,  type: "Meccan" },
  { number: 79,  arabic: "النَّازِعَات",       name: "An-Nazi'at",        verses: 46,  type: "Meccan" },
  { number: 80,  arabic: "عَبَسَ",             name: "'Abasa",            verses: 42,  type: "Meccan" },
  { number: 81,  arabic: "التَّكوِير",         name: "At-Takwir",         verses: 29,  type: "Meccan" },
  { number: 82,  arabic: "الانفِطَار",         name: "Al-Infitar",        verses: 19,  type: "Meccan" },
  { number: 83,  arabic: "المُطَفِّفِين",      name: "Al-Mutaffifin",     verses: 36,  type: "Meccan" },
  { number: 84,  arabic: "الانشِقَاق",         name: "Al-Inshiqaq",       verses: 25,  type: "Meccan" },
  { number: 85,  arabic: "البُرُوج",           name: "Al-Buruj",          verses: 22,  type: "Meccan" },
  { number: 86,  arabic: "الطَّارِق",          name: "At-Tariq",          verses: 17,  type: "Meccan" },
  { number: 87,  arabic: "الأعْلَى",           name: "Al-A'la",           verses: 19,  type: "Meccan" },
  { number: 88,  arabic: "الغَاشِيَة",         name: "Al-Ghashiyah",      verses: 26,  type: "Meccan" },
  { number: 89,  arabic: "الفَجْر",            name: "Al-Fajr",           verses: 30,  type: "Meccan" },
  { number: 90,  arabic: "البَلَد",            name: "Al-Balad",          verses: 20,  type: "Meccan" },
  { number: 91,  arabic: "الشَّمْس",           name: "Ash-Shams",         verses: 15,  type: "Meccan" },
  { number: 92,  arabic: "اللَّيْل",           name: "Al-Layl",           verses: 21,  type: "Meccan" },
  { number: 93,  arabic: "الضُّحَى",           name: "Ad-Duha",           verses: 11,  type: "Meccan" },
  { number: 94,  arabic: "الشَّرْح",           name: "Ash-Sharh",         verses: 8,   type: "Meccan" },
  { number: 95,  arabic: "التِّين",            name: "At-Tin",            verses: 8,   type: "Meccan" },
  { number: 96,  arabic: "العَلَق",            name: "Al-'Alaq",          verses: 19,  type: "Meccan" },
  { number: 97,  arabic: "القَدْر",            name: "Al-Qadr",           verses: 5,   type: "Meccan" },
  { number: 98,  arabic: "البَيِّنَة",         name: "Al-Bayyinah",       verses: 8,   type: "Madinan" },
  { number: 99,  arabic: "الزَّلزَلَة",        name: "Az-Zalzalah",       verses: 8,   type: "Madinan" },
  { number: 100, arabic: "العَادِيَات",        name: "Al-'Adiyat",        verses: 11,  type: "Meccan" },
  { number: 101, arabic: "القَارِعَة",         name: "Al-Qari'ah",        verses: 11,  type: "Meccan" },
  { number: 102, arabic: "التَّكَاثُر",        name: "At-Takathur",       verses: 8,   type: "Meccan" },
  { number: 103, arabic: "العَصْر",            name: "Al-'Asr",           verses: 3,   type: "Meccan" },
  { number: 104, arabic: "الهُمَزَة",          name: "Al-Humazah",        verses: 9,   type: "Meccan" },
  { number: 105, arabic: "الفِيل",             name: "Al-Fil",            verses: 5,   type: "Meccan" },
  { number: 106, arabic: "قُرَيْش",            name: "Quraysh",           verses: 4,   type: "Meccan" },
  { number: 107, arabic: "المَاعُون",          name: "Al-Ma'un",          verses: 7,   type: "Meccan" },
  { number: 108, arabic: "الكَوثَر",           name: "Al-Kawthar",        verses: 3,   type: "Meccan" },
  { number: 109, arabic: "الكَافِرُون",        name: "Al-Kafirun",        verses: 6,   type: "Meccan" },
  { number: 110, arabic: "النَّصْر",           name: "An-Nasr",           verses: 3,   type: "Madinan" },
  { number: 111, arabic: "المَسَد",            name: "Al-Masad",          verses: 5,   type: "Meccan" },
  { number: 112, arabic: "الإخْلَاص",          name: "Al-Ikhlas",         verses: 4,   type: "Meccan" },
  { number: 113, arabic: "الفَلَق",            name: "Al-Falaq",          verses: 5,   type: "Meccan" },
  { number: 114, arabic: "النَّاس",            name: "An-Nas",            verses: 6,   type: "Meccan" },
];

// ─── Config 
const INITIAL_VISIBLE = 6;
let currentAudio = null;
let currentBtn   = null;
let currentIndex = null;

function getAudioUrl(number) {
  return `https://server16.mp3quran.net/soufi/Rewayat-Hafs-A-n-Assem/${String(number).padStart(3,"0")}.mp3`;
}

function setPlayingState(btn, playing) {
  const icon = btn.querySelector("i");
  if (!icon) return;
  if (playing) {
    icon.className = "fa-solid fa-pause";
    btn.classList.add("playing");
  } else {
    icon.className = "fa-solid fa-microphone";
    btn.classList.remove("playing");
  }
}

function stopCurrent() {
  if (currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; }
  if (currentBtn)   setPlayingState(currentBtn, false);
  currentAudio = currentBtn = null;
  currentIndex = null;
}

function handleListen(surahNumber, btn) {
  if (currentIndex === surahNumber && currentAudio) {
    if (!currentAudio.paused) {
      currentAudio.pause();
      setPlayingState(btn, false);
    } else {
      currentAudio.play();
      setPlayingState(btn, true);
    }
    return;
  }
  stopCurrent();
  const audio = new Audio(getAudioUrl(surahNumber));
  currentAudio = audio; currentBtn = btn; currentIndex = surahNumber;
  setPlayingState(btn, true);
  audio.play().catch(() => setPlayingState(btn, false));
  audio.addEventListener("ended", () => {
    setPlayingState(btn, false);
    currentAudio = currentBtn = null; currentIndex = null;
  });
  audio.addEventListener("error", () => setPlayingState(btn, false));
}

// ─── Build Cards 
function buildSurahCards() {
  const container = document.querySelector(".surah-list");
  if (!container) { console.error("quran.js: .surah-list not found"); return; }

  container.innerHTML = "";
  let showingAll = false;

  // Render all cards
  const cards = SURAHS.map((surah) => {
    const card = document.createElement("div");
    card.className = "surah-card";
    card.innerHTML = `
      <div class="surah-number">${surah.number}</div>
      <div class="surah-info">
        <span class="surah-arabic">${surah.arabic}</span>
        <span class="surah-name">${surah.name}</span>
        <span class="surah-meta">${surah.verses} verses · ${surah.type}</span>
      </div>
      <button class="listenBtn" aria-label="Listen to ${surah.name}">
        <i class="fa-solid fa-microphone"></i>
      </button>
    `;
    card.querySelector(".listenBtn").addEventListener("click", function () {
      handleListen(surah.number, this);
    });
    container.appendChild(card);
    return card;
  });

  // Hide cards beyond INITIAL_VISIBLE
  function applyVisibility() {
    cards.forEach((card, i) => {
      card.style.display = (showingAll || i < INITIAL_VISIBLE) ? "" : "none";
    });
  }
  applyVisibility();

  // "See All / Show Less" button
  const toggleWrapper = document.createElement("div");
  toggleWrapper.className = "surah-toggle-wrapper";

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "surah-toggle-btn";
  toggleBtn.innerHTML = `See All <i class="fa-solid fa-chevron-down"></i>`;

  toggleBtn.addEventListener("click", () => {
    showingAll = !showingAll;
    applyVisibility();
    toggleBtn.classList.toggle("expanded", showingAll);
    toggleBtn.innerHTML = showingAll
      ? `Show Less <i class="fa-solid fa-chevron-up"></i>`
      : `See All <i class="fa-solid fa-chevron-down"></i>`;
    if (!showingAll) {
      container.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  toggleWrapper.appendChild(toggleBtn);
  container.parentNode.insertBefore(toggleWrapper, container.nextSibling);

  console.log(` quran.js: ${SURAHS.length} surah cards rendered.`);
}

// ─── Search Filter 
function initSearch() {
  const input = document.getElementById("surahSearch");
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    document.querySelectorAll(".surah-card").forEach((card) => {
      const name   = card.querySelector(".surah-name")?.textContent.toLowerCase() || "";
      const arabic = card.querySelector(".surah-arabic")?.textContent || "";
      const num    = card.querySelector(".surah-number")?.textContent.trim() || "";
      const match  = !q || name.includes(q) || arabic.includes(q) || num.includes(q);
      card.style.display = match ? "" : "none";
    });
    const toggleWrapper = document.querySelector(".surah-toggle-wrapper");
    if (toggleWrapper) toggleWrapper.style.display = q ? "none" : "";
  });
}

// ─── Init 
function init() {
  buildSurahCards();
  initSearch();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
