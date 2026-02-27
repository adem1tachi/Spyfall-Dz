const CATEGORIES = {
    places: {
        name: "أماكن",
        words: ["مطار", "مستشفى", "مطعم", "فندق", "شاطئ", "ملعب", "مركز تجاري", "حديقة", "محطة قطار", "محطة حافلات", "صيدلية", "بنك", "مسبح", "صالة رياضية", "متحف", "مدرسة", "جامعة", "مكتبة", "مخبزة", "مقهى", "سوق", "مسجد", "شارع", "جسر", "ميناء", "جزيرة", "غابة", "صحراء", "جبل", "موقف سيارات", "محطة وقود", "فندق فاخر", "محل ملابس", "محل هواتف", "مطبخ", "غرفة نوم", "مصعد", "سطح بناية", "حديقة حيوانات", "مركز شرطة"]
    },
    professions: {
        name: "أشخاص ومهن",
        words: ["طبيب", "شرطي", "معلم", "طباخ", "سائق", "مهندس", "لاعب كرة قدم", "ممثل", "مغني", "صحفي", "حارس أمن", "طيار", "ممرض", "مصور", "بائع", "ميكانيكي", "نجار", "حداد", "مزارع", "صياد", "خباز", "عامل نظافة", "مدير", "طالب", "أستاذ", "طفل", "سائح", "عامل بناء", "كهربائي", "سباك", "رجل إطفاء", "قاضٍ", "محامي", "حلاق", "ساعي بريد", "جندي", "حارس مرمى", "مبرمج", "مصمم", "سائق حافلة"]
    },
    food: {
        name: "أطعمة ومشروبات",
        words: ["بيتزا", "برغر", "شاورما", "كسكس", "أرز", "سلطة", "خبز", "كعكة", "شوكولاتة", "قهوة", "شاي", "عصير", "حليب", "ماء", "بطاطا مقلية", "آيس كريم", "تفاح", "موز", "برتقال", "تمر", "بيض", "جبن", "زبدة", "عسل", "حساء", "سمك", "دجاج", "لحم", "ساندويتش", "فطيرة", "حلويات", "فشار", "بسكويت", "لبن", "نعناع", "ليمون", "صلصة", "طاجين", "شخشوخة", "حريرة"]
    },
    daily: {
        name: "أشياء يومية",
        words: ["هاتف", "سيارة", "كرسي", "طاولة", "ساعة", "حقيبة", "نظارات", "مفتاح", "باب", "نافذة", "قلم", "دفتر", "حاسوب", "سماعات", "زجاجة", "مصباح", "شاشة", "شاحن", "بطارية", "حقيبة ظهر", "مظلة", "مرآة", "وسادة", "بطانية", "ملعقة", "شوكة", "سكين", "طبق", "كوب", "تلفاز", "جهاز تحكم", "دراجة", "خوذة", "حذاء", "قبعة", "قميص", "سروال", "منشفة", "فرشاة أسنان", "صابون"]
    },
    algeria: {
        name: "ثقافة الجزائر",
        words: ["علم الجزائر", "1000 دينار جزائري", "تيميمون", "وهران", "عنابة", "سطيف", "قسنطينة", "كاشير", "زلابية بوفاريك", "كسكس جزائري", "بوراك عنابي", "شخشوخة", "طاجين زيتون", "محاجب", "شربة رمضان", "حريرة رمضان", "ملعب نيلسون مانديلا", "بيتزا كاري", "كارانتيكا", "فريط أوملات", "مقام الشهيد", "سوق الجمعة", "الشاب خالد", "شاب مامي", "سكنات عدل", "موبيليس", "حافلة ايتوزا", "يسير (نقل الركاب)", "ياليدين (نقل البضائع)", "محرز", "سليماني", "مبولحي", "بونجاح", "المنتخب الوطني", "الراي", "الجلفة", "القبايل", "حميدة الستار"]
    },
    kolea: {
        name: "المدرسة العليا (Koléa)",
        words: ["الكوس", "كلوب EIC", "كلوب EXCELLENCE", "كلوب nextgene", "كلوب innovation", "خِدمة (مصمم اللعبة)", "مدير ESC", "مدير l'inps", "خري (بروفسيور في EHEC)", "العرباني (بروفسيور في l'inps)", "المطعم المركزي", "المدرسة العريقة ESC", "L'inps العظيمة", "رياض (الفوايي تع l'inps)", "ملعب EHEC", "مكتب البريد ENSM", "المكتبة", "الإقامة حمون", "الإقامة يمينة", "الاقامة سبنطوط", "الإقامة خدوجة", "كلاسمو", "كونكور", "نقطة اقصائية", "ايكزاما", "مجلس تأديبي", "حسيسن", "ريسطو", "زيتون بالحليب", "لعبة الحبار", "الستاد ESGEN", "الكور", "لونفي", "الإدارة", "الشوفار المتحرش", "تمثال الذرة الرومبوا", "بروغرس", "لابورس"]
    }
};

let gameState = {
    players: ["لاعب 1", "لاعب 2", "لاعب 3"],
    spiesCount: 1,
    selectedCategories: Object.keys(CATEGORIES),
    currentWord: "",
    assignments: [],
    revealIndex: 0
};

// Persistence Logic
function saveSettings() {
    const settings = {
        players: gameState.players,
        spiesCount: gameState.spiesCount,
        selectedCategories: gameState.selectedCategories
    };
    localStorage.setItem('spyfall_settings', JSON.stringify(settings));
}

function loadSettings() {
    const saved = localStorage.getItem('spyfall_settings');
    if (saved) {
        try {
            const settings = JSON.parse(saved);
            gameState.players = settings.players || gameState.players;
            gameState.spiesCount = settings.spiesCount || gameState.spiesCount;
            gameState.selectedCategories = settings.selectedCategories || gameState.selectedCategories;
        } catch (e) {
            console.error("Error loading settings:", e);
        }
    }
}

const screens = {
    home: document.getElementById('home-screen'),
    reveal: document.getElementById('reveal-screen'),
    game: document.getElementById('game-active-screen')
};

const modals = {
    overlay: document.getElementById('modal-overlay'),
    spies: document.getElementById('spies-modal'),
    players: document.getElementById('players-modal'),
    categories: document.getElementById('categories-modal'),
    info: document.getElementById('info-modal')
};

function init() {
    loadSettings();
    updateDisplays();
    setupEventListeners();
    renderPlayerInputs();
    renderCategories();
}

function updateDisplays() {
    document.getElementById('spies-count-display').innerText = gameState.spiesCount;
    document.getElementById('players-count-display').innerText = gameState.players.length;
    document.getElementById('spies-val').innerText = gameState.spiesCount;
    document.getElementById('players-val').innerText = gameState.players.length;

    const allKeys = Object.keys(CATEGORIES);
    const catLabel = gameState.selectedCategories.length === allKeys.length ? "الكل" : gameState.selectedCategories.length;
    document.getElementById('selected-categories-display').innerText = catLabel;
}

function setupEventListeners() {
    document.getElementById('spies-settings-btn').onclick = () => openModal('spies');
    document.getElementById('players-settings-btn').onclick = () => openModal('players');
    document.getElementById('categories-settings-btn').onclick = () => openModal('categories');
    document.getElementById('info-btn').onclick = () => openModal('info');

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.onclick = () => {
            modals.overlay.classList.add('hidden');
            Object.values(modals).forEach(m => { if (m !== modals.overlay) m.classList.add('hidden') });
            updateDisplays();
        };
    });

    document.querySelector('#spies-modal .step-up').onclick = () => {
        if (gameState.spiesCount < Math.floor(gameState.players.length / 2)) {
            gameState.spiesCount++;
            updateDisplays();
            saveSettings();
        }
    };
    document.querySelector('#spies-modal .step-down').onclick = () => {
        if (gameState.spiesCount > 1) {
            gameState.spiesCount--;
            updateDisplays();
            saveSettings();
        }
    };

    document.getElementById('p-up').onclick = () => {
        gameState.players.push(`لاعب ${gameState.players.length + 1}`);
        renderPlayerInputs();
        updateDisplays();
        saveSettings();
    };
    document.getElementById('p-down').onclick = () => {
        if (gameState.players.length > 3) {
            gameState.players.pop();
            renderPlayerInputs();
            updateDisplays();
            saveSettings();
        }
    };

    document.getElementById('start-game-btn').onclick = startGame;
    document.getElementById('reveal-role-btn').onclick = revealRole;
    document.getElementById('next-player-btn').onclick = nextPlayer;
    document.getElementById('end-game-btn').onclick = () => location.reload();

    // Home button listeners
    document.querySelectorAll('.go-home-btn').forEach(btn => {
        btn.onclick = () => {
            screens.reveal.classList.add('hidden');
            screens.game.classList.add('hidden');
            screens.home.classList.remove('hidden');
        };
    });
}

function openModal(name) {
    modals.overlay.classList.remove('hidden');
    modals[name].classList.remove('hidden');
}

function renderPlayerInputs() {
    const container = document.getElementById('player-inputs');
    container.innerHTML = '';
    gameState.players.forEach((p, i) => {
        const input = document.createElement('input');
        input.className = 'player-input';
        input.value = p;
        input.onchange = (e) => {
            gameState.players[i] = e.target.value;
            saveSettings();
        };
        container.appendChild(input);
    });
}

function renderCategories() {
    const container = document.getElementById('categories-list');
    container.innerHTML = '';
    Object.entries(CATEGORIES).forEach(([key, cat]) => {
        const div = document.createElement('div');
        div.className = `category-item ${gameState.selectedCategories.includes(key) ? 'selected' : ''}`;
        div.innerText = cat.name;
        div.onclick = () => {
            if (gameState.selectedCategories.includes(key)) {
                if (gameState.selectedCategories.length > 1) {
                    gameState.selectedCategories = gameState.selectedCategories.filter(k => k !== key);
                }
            } else {
                gameState.selectedCategories.push(key);
            }
            saveSettings();
            renderCategories();
            updateDisplays(); // Ensure main screen display updates too
        };
        container.appendChild(div);
    });
}

function startGame() {
    if (gameState.selectedCategories.length === 0) return alert("اختر قسماً واحداً على الأقل");

    const randomCatKey = gameState.selectedCategories[Math.floor(Math.random() * gameState.selectedCategories.length)];
    const words = CATEGORIES[randomCatKey].words;
    gameState.currentWord = words[Math.floor(Math.random() * words.length)];

    let roles = new Array(gameState.players.length).fill("player");
    for (let i = 0; i < gameState.spiesCount; i++) {
        let r;
        do { r = Math.floor(Math.random() * roles.length) } while (roles[r] === "spy");
        roles[r] = "spy";
    }

    gameState.assignments = gameState.players.map((name, i) => ({
        name: name,
        word: roles[i] === "spy" ? "أنت الجاسوس! 🕵️‍♂️" : gameState.currentWord,
        isSpy: roles[i] === "spy"
    }));

    gameState.assignments = gameState.assignments.sort(() => Math.random() - 0.5);
    gameState.revealIndex = 0;
    showRevealScreen();
}

function showRevealScreen() {
    screens.home.classList.add('hidden');
    screens.reveal.classList.remove('hidden');
    updateRevealCard();
}

function updateRevealCard() {
    const player = gameState.assignments[gameState.revealIndex];
    document.getElementById('current-player-name').innerText = player.name;
    document.getElementById('secret-word-display').classList.add('hidden');
    document.getElementById('role-guidance').classList.add('hidden');
    document.getElementById('reveal-role-btn').classList.remove('hidden');
    document.getElementById('next-player-btn').classList.add('hidden');
}

function revealRole() {
    const player = gameState.assignments[gameState.revealIndex];
    const wordEl = document.getElementById('secret-word-display');
    const guideEl = document.getElementById('role-guidance');

    wordEl.innerText = player.word;
    wordEl.classList.remove('hidden');

    if (player.isSpy) {
        guideEl.innerText = "أنت الجاسوس! حاول تخمين الكلمة السرية من خلال أسئلة الآخرين وتجنب كشف هويتك.";
    } else {
        guideEl.innerText = "أنت من المواطنين. اطرح أسئلة ذكية لكشف الجاسوس دون الكشف عن المكان السري.";
    }
    guideEl.classList.remove('hidden');

    document.getElementById('reveal-role-btn').classList.add('hidden');
    document.getElementById('next-player-btn').classList.remove('hidden');
}

function nextPlayer() {
    gameState.revealIndex++;
    if (gameState.revealIndex < gameState.assignments.length) {
        updateRevealCard();
    } else {
        screens.reveal.classList.add('hidden');
        screens.game.classList.remove('hidden');
    }
}

init();
