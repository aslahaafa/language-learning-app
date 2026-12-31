(function () {
  "use strict";

  const STORAGE_KEY = "codealpha_lingua_state_v1";
  const DAILY_GOAL = 5;

  const LANGUAGES = {
    spanish: { label: "Spanish", flag: "🇪🇸", greeting: "¡Hola! ¿Cómo estás?", speechLang: "es-ES" },
    french: { label: "French", flag: "🇫🇷", greeting: "Bonjour ! Ça va ?", speechLang: "fr-FR" },
    japanese: { label: "Japanese", flag: "🇯🇵", greeting: "こんにちは！元気？", speechLang: "ja-JP" },
    german: { label: "German", flag: "🇩🇪", greeting: "Hallo! Wie geht's?", speechLang: "de-DE" }
  };

  const CATEGORIES = ["Vocabulary", "Phrases", "Grammar", "Travel"];

  const CATEGORY_META = {
    Vocabulary: { label: "Vocabulary", icon: "📚", desc: "Core everyday nouns, greetings, and essential words." },
    Phrases: { label: "Phrases", icon: "💬", desc: "Natural conversation starters and polite replies." },
    Grammar: { label: "Grammar", icon: "🧩", desc: "Key sentence patterns and verb structures." },
    Travel: { label: "Travel & Food", icon: "✈️", desc: "Directions, dining, prices, and getting around." }
  };

  const BUILTIN_CARDS = [
    // Spanish (12)
    { id: "es-1", lang: "spanish", category: "Vocabulary", term: "Hola", translation: "Hello", pronunciation: "/OH-lah/", example: "¡Hola! ¿Cómo estás?", exampleEn: "Hello! How are you?" },
    { id: "es-2", lang: "spanish", category: "Vocabulary", term: "Gracias", translation: "Thank you", pronunciation: "/GRAH-syahs/", example: "Muchas gracias por tu ayuda.", exampleEn: "Thank you very much for your help." },
    { id: "es-3", lang: "spanish", category: "Vocabulary", term: "Agua", translation: "Water", pronunciation: "/AH-gwah/", example: "Un vaso de agua, por favor.", exampleEn: "A glass of water, please." },
    { id: "es-4", lang: "spanish", category: "Phrases", term: "¿Cómo estás?", translation: "How are you?", pronunciation: "/KOH-moh ehs-TAHS/", example: "Hola Mateo, ¿cómo estás hoy?", exampleEn: "Hi Mateo, how are you today?" },
    { id: "es-5", lang: "spanish", category: "Phrases", term: "Mucho gusto", translation: "Nice to meet you", pronunciation: "/MOO-choh GOOS-toh/", example: "Soy Ana. ¡Mucho gusto!", exampleEn: "I am Ana. Nice to meet you!" },
    { id: "es-6", lang: "spanish", category: "Phrases", term: "No entiendo", translation: "I don't understand", pronunciation: "/noh ehn-TYEHN-doh/", example: "Lo siento, no entiendo esta palabra.", exampleEn: "I'm sorry, I don't understand this word." },
    { id: "es-7", lang: "spanish", category: "Grammar", term: "Yo soy / Yo estoy", translation: "I am (permanent / temporary)", pronunciation: "/yoh soy / yoh ehs-TOY/", example: "Yo soy estudiante y estoy feliz.", exampleEn: "I am a student and I am happy." },
    { id: "es-8", lang: "spanish", category: "Grammar", term: "Me gusta...", translation: "I like...", pronunciation: "/meh GOOS-tah/", example: "Me gusta aprender español.", exampleEn: "I like learning Spanish." },
    { id: "es-9", lang: "spanish", category: "Grammar", term: "Tengo que...", translation: "I have to...", pronunciation: "/TEHN-goh keh/", example: "Tengo que estudiar esta noche.", exampleEn: "I have to study tonight." },
    { id: "es-10", lang: "spanish", category: "Travel", term: "¿Dónde está el baño?", translation: "Where is the restroom?", pronunciation: "/DOHN-deh ehs-TAH ehl BAH-nyoh/", example: "Disculpe, ¿dónde está el baño?", exampleEn: "Excuse me, where is the restroom?" },
    { id: "es-11", lang: "spanish", category: "Travel", term: "La cuenta, por favor", translation: "The bill, please", pronunciation: "/lah KWEHN-tah pohr fah-BOHR/", example: "Camarero, la cuenta, por favor.", exampleEn: "Waiter, the bill, please." },
    { id: "es-12", lang: "spanish", category: "Travel", term: "¿Cuánto cuesta?", translation: "How much does it cost?", pronunciation: "/KWAHN-toh KWEHS-tah/", example: "¿Cuánto cuesta este boleto?", exampleEn: "How much does this ticket cost?" },

    // French (12)
    { id: "fr-1", lang: "french", category: "Vocabulary", term: "Bonjour", translation: "Hello / Good morning", pronunciation: "/bohn-ZHOOR/", example: "Bonjour, comment allez-vous ?", exampleEn: "Hello, how are you?" },
    { id: "fr-2", lang: "french", category: "Vocabulary", term: "Merci", translation: "Thank you", pronunciation: "/mehr-SEE/", example: "Merci beaucoup pour votre aide.", exampleEn: "Thank you very much for your help." },
    { id: "fr-3", lang: "french", category: "Vocabulary", term: "Pain", translation: "Bread", pronunciation: "/pan/", example: "Je voudrais du pain frais.", exampleEn: "I would like some fresh bread." },
    { id: "fr-4", lang: "french", category: "Phrases", term: "Comment ça va ?", translation: "How's it going?", pronunciation: "/koh-mahn sah VAH/", example: "Salut ! Comment ça va ?", exampleEn: "Hi! How's it going?" },
    { id: "fr-5", lang: "french", category: "Phrases", term: "S'il vous plaît", translation: "Please (polite)", pronunciation: "/seel voo PLEH/", example: "Un café, s'il vous plaît.", exampleEn: "A coffee, please." },
    { id: "fr-6", lang: "french", category: "Phrases", term: "Je ne comprends pas", translation: "I don't understand", pronunciation: "/zhuh nuh kohm-prahn PAH/", example: "Pardon, je ne comprends pas.", exampleEn: "Excuse me, I don't understand." },
    { id: "fr-7", lang: "french", category: "Grammar", term: "Je suis...", translation: "I am...", pronunciation: "/zhuh SWEE/", example: "Je suis prêt pour le cours.", exampleEn: "I am ready for the class." },
    { id: "fr-8", lang: "french", category: "Grammar", term: "J'aime...", translation: "I like / I love...", pronunciation: "/zhem/", example: "J'aime écouter de la musique.", exampleEn: "I like listening to music." },
    { id: "fr-9", lang: "french", category: "Grammar", term: "Il y a...", translation: "There is / There are...", pronunciation: "/eel ee AH/", example: "Il y a un parc près d'ici.", exampleEn: "There is a park near here." },
    { id: "fr-10", lang: "french", category: "Travel", term: "Où est la gare ?", translation: "Where is the train station?", pronunciation: "/oo eh lah GAHR/", example: "Excusez-moi, où est la gare ?", exampleEn: "Excuse me, where is the train station?" },
    { id: "fr-11", lang: "french", category: "Travel", term: "L'addition, s'il vous plaît", translation: "The check, please", pronunciation: "/lah-dee-SYOHN seel voo PLEH/", example: "Monsieur, l'addition, s'il vous plaît.", exampleEn: "Sir, the check, please." },
    { id: "fr-12", lang: "french", category: "Travel", term: "Combien ça coûte ?", translation: "How much does it cost?", pronunciation: "/kohm-BYEN sah KOOT/", example: "Ce croissant, combien ça coûte ?", exampleEn: "How much does this croissant cost?" },

    // Japanese (12)
    { id: "ja-1", lang: "japanese", category: "Vocabulary", term: "こんにちは", translation: "Hello", pronunciation: "/kon-nee-chee-wah/", example: "こんにちは、元気ですか？", exampleEn: "Hello, how are you?" },
    { id: "ja-2", lang: "japanese", category: "Vocabulary", term: "ありがとう", translation: "Thank you", pronunciation: "/ah-ree-gah-toh/", example: "手伝ってくれてありがとう。", exampleEn: "Thank you for helping me." },
    { id: "ja-3", lang: "japanese", category: "Vocabulary", term: "水 (みず)", translation: "Water", pronunciation: "/mee-zoo/", example: "水をください。", exampleEn: "Water, please." },
    { id: "ja-4", lang: "japanese", category: "Phrases", term: "はじめまして", translation: "Nice to meet you", pronunciation: "/hah-jee-meh-mah-shee-teh/", example: "はじめまして、ケンです。", exampleEn: "Nice to meet you, I'm Ken." },
    { id: "ja-5", lang: "japanese", category: "Phrases", term: "すみません", translation: "Excuse me / Sorry", pronunciation: "/soo-mee-mah-sehn/", example: "すみません、今何時ですか？", exampleEn: "Excuse me, what time is it now?" },
    { id: "ja-6", lang: "japanese", category: "Phrases", term: "分かりません", translation: "I don't understand", pronunciation: "/wah-kah-ree-mah-sehn/", example: "ごめんなさい、分かりません。", exampleEn: "I'm sorry, I don't understand." },
    { id: "ja-7", lang: "japanese", category: "Grammar", term: "〜です (desu)", translation: "To be (polite ending)", pronunciation: "/dess/", example: "私は学生です。", exampleEn: "I am a student." },
    { id: "ja-8", lang: "japanese", category: "Grammar", term: "〜が好きです", translation: "I like...", pronunciation: "/gah soo-kee dess/", example: "音楽が好きです。", exampleEn: "I like music." },
    { id: "ja-9", lang: "japanese", category: "Grammar", term: "〜があります", translation: "There is (non-living)", pronunciation: "/gah ah-ree-mahss/", example: "机の上に本があります。", exampleEn: "There is a book on the desk." },
    { id: "ja-10", lang: "japanese", category: "Travel", term: "駅はどこですか？", translation: "Where is the station?", pronunciation: "/eh-kee wah doh-koh dess kah/", example: "すみません、駅はどこですか？", exampleEn: "Excuse me, where is the station?" },
    { id: "ja-11", lang: "japanese", category: "Travel", term: "お会計お願いします", translation: "The bill, please", pronunciation: "/oh-kai-keh oh-neh-gai shee-mahss/", example: "すみません、お会計お願いします。", exampleEn: "Excuse me, the bill please." },
    { id: "ja-12", lang: "japanese", category: "Travel", term: "いくらですか？", translation: "How much is it?", pronunciation: "/ee-koo-rah dess kah/", example: "これはいくらですか？", exampleEn: "How much is this?" },

    // German (12)
    { id: "de-1", lang: "german", category: "Vocabulary", term: "Hallo", translation: "Hello", pronunciation: "/HAH-loh/", example: "Hallo, wie geht es dir?", exampleEn: "Hello, how are you?" },
    { id: "de-2", lang: "german", category: "Vocabulary", term: "Danke", translation: "Thank you", pronunciation: "/DAHN-kuh/", example: "Vielen Dank für deine Hilfe!", exampleEn: "Thank you very much for your help!" },
    { id: "de-3", lang: "german", category: "Vocabulary", term: "Wasser", translation: "Water", pronunciation: "/VAH-ser/", example: "Ein Glas Wasser, bitte.", exampleEn: "A glass of water, please." },
    { id: "de-4", lang: "german", category: "Phrases", term: "Wie geht's?", translation: "How are you?", pronunciation: "/vee GAYTS/", example: "Hi Lukas, wie geht's?", exampleEn: "Hi Lukas, how are you?" },
    { id: "de-5", lang: "german", category: "Phrases", term: "Entschuldigung", translation: "Excuse me / Sorry", pronunciation: "/ent-SHOOL-dee-goong/", example: "Entschuldigung, sprechen Sie Englisch?", exampleEn: "Excuse me, do you speak English?" },
    { id: "de-6", lang: "german", category: "Phrases", term: "Ich verstehe nicht", translation: "I don't understand", pronunciation: "/ikh fehr-SHTAY-uh nikht/", example: "Es tut mir leid, ich verstehe nicht.", exampleEn: "I'm sorry, I don't understand." },
    { id: "de-7", lang: "german", category: "Grammar", term: "Ich bin...", translation: "I am...", pronunciation: "/ikh bin/", example: "Ich bin neu in Berlin.", exampleEn: "I am new in Berlin." },
    { id: "de-8", lang: "german", category: "Grammar", term: "Ich möchte...", translation: "I would like...", pronunciation: "/ikh MUKH-tuh/", example: "Ich möchte einen Tee bestellen.", exampleEn: "I would like to order a tea." },
    { id: "de-9", lang: "german", category: "Grammar", term: "Es gibt...", translation: "There is / There are...", pronunciation: "/ess geept/", example: "Es gibt ein Café um die Ecke.", exampleEn: "There is a café around the corner." },
    { id: "de-10", lang: "german", category: "Travel", term: "Wo ist der Bahnhof?", translation: "Where is the train station?", pronunciation: "/voh ist dehr BAHN-hohf/", example: "Entschuldigung, wo ist der Bahnhof?", exampleEn: "Excuse me, where is the train station?" },
    { id: "de-11", lang: "german", category: "Travel", term: "Die Rechnung, bitte", translation: "The bill, please", pronunciation: "/dee REKH-noong BIT-uh/", example: "Wir möchten zahlen. Die Rechnung, bitte.", exampleEn: "We would like to pay. The bill, please." },
    { id: "de-12", lang: "german", category: "Travel", term: "Wie viel kostet das?", translation: "How much does this cost?", pronunciation: "/vee feel KOHS-tet dahs/", example: "Wie viel kostet das Ticket?", exampleEn: "How much does the ticket cost?" }
  ];

  function toLocalDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDays(isoDate, delta) {
    const p = isoDate.split("-").map(Number);
    const dt = new Date(p[0], p[1] - 1, p[2]);
    dt.setDate(dt.getDate() + delta);
    return toLocalDate(dt);
  }

  function defaultState() {
    return {
      selectedLang: "spanish",
      customCards: [],
      statusById: {},       // cardId -> "mastered" | "practice"
      dailyCounts: {},      // YYYY-MM-DD -> count learned
      activeDays: [],       // array of YYYY-MM-DD
      quizHistory: []       // { lang, score, total, pct, date }
    };
  }

  let state = defaultState();
  let activeTab = "dashboard";
  let selectedCategory = "All";
  let deck = [];
  let currentIndex = 0;
  let isFlipped = false;
  let toastTimer = null;
  let pendingConfirmAction = null;
  let spotlightCard = null;

  // Quiz runtime state
  let quiz = null;

  const els = {
    languageSelect: document.getElementById("languageSelect"),
    openAddCardBtn: document.getElementById("openAddCardBtn"),
    tabPills: document.querySelectorAll(".tab-pill"),
    streakBadge: document.getElementById("streakBadge"),
    dailyGoalBadge: document.getElementById("dailyGoalBadge"),
    dashboardView: document.getElementById("dashboardView"),
    learnView: document.getElementById("learnView"),
    quizView: document.getElementById("quizView"),
    progressView: document.getElementById("progressView"),
    // Dashboard
    heroEyebrow: document.getElementById("heroEyebrow"),
    heroTitle: document.getElementById("heroTitle"),
    heroSubtitle: document.getElementById("heroSubtitle"),
    heroStartLessonBtn: document.getElementById("heroStartLessonBtn"),
    heroStartQuizBtn: document.getElementById("heroStartQuizBtn"),
    heroRingFill: document.getElementById("heroRingFill"),
    heroRingPct: document.getElementById("heroRingPct"),
    dashMastered: document.getElementById("dashMastered"),
    dashMasteredFill: document.getElementById("dashMasteredFill"),
    dashMasteredFoot: document.getElementById("dashMasteredFoot"),
    dashDaily: document.getElementById("dashDaily"),
    dashDailyFill: document.getElementById("dashDailyFill"),
    dashDailyFoot: document.getElementById("dashDailyFoot"),
    dashStreak: document.getElementById("dashStreak"),
    dashStreakFill: document.getElementById("dashStreakFill"),
    dashStreakFoot: document.getElementById("dashStreakFoot"),
    dashAccuracy: document.getElementById("dashAccuracy"),
    dashAccuracyFill: document.getElementById("dashAccuracyFill"),
    dashQuizzesFoot: document.getElementById("dashQuizzesFoot"),
    dashLangGrid: document.getElementById("dashLangGrid"),
    dashCatSubtitle: document.getElementById("dashCatSubtitle"),
    dashCategoryGrid: document.getElementById("dashCategoryGrid"),
    spotlightSpeakBtn: document.getElementById("spotlightSpeakBtn"),
    spotlightTerm: document.getElementById("spotlightTerm"),
    spotlightPron: document.getElementById("spotlightPron"),
    spotlightTrans: document.getElementById("spotlightTrans"),
    spotlightExample: document.getElementById("spotlightExample"),
    dashQuizShortcutBtn: document.getElementById("dashQuizShortcutBtn"),
    dashRecentQuizzes: document.getElementById("dashRecentQuizzes"),
    catPills: document.querySelectorAll(".cat-pill"),
    cardCounter: document.getElementById("cardCounter"),
    lessonProgressFill: document.getElementById("lessonProgressFill"),
    lessonProgressText: document.getElementById("lessonProgressText"),
    shuffleDeckBtn: document.getElementById("shuffleDeckBtn"),
    flashcard: document.getElementById("flashcard"),
    cardCategoryFront: document.getElementById("cardCategoryFront"),
    cardStatusFront: document.getElementById("cardStatusFront"),
    cardTerm: document.getElementById("cardTerm"),
    cardPronunciation: document.getElementById("cardPronunciation"),
    speakFrontBtn: document.getElementById("speakFrontBtn"),
    cardCategoryBack: document.getElementById("cardCategoryBack"),
    speakBackBtn: document.getElementById("speakBackBtn"),
    cardTranslation: document.getElementById("cardTranslation"),
    cardExampleTarget: document.getElementById("cardExampleTarget"),
    cardExampleEnglish: document.getElementById("cardExampleEnglish"),
    prevCardBtn: document.getElementById("prevCardBtn"),
    flipCardBtn: document.getElementById("flipCardBtn"),
    nextCardBtn: document.getElementById("nextCardBtn"),
    markPracticeBtn: document.getElementById("markPracticeBtn"),
    markMasteredBtn: document.getElementById("markMasteredBtn"),
    // Quiz
    quizSetupPanel: document.getElementById("quizSetupPanel"),
    quizLangName: document.getElementById("quizLangName"),
    quizCategorySelect: document.getElementById("quizCategorySelect"),
    quizLengthSelect: document.getElementById("quizLengthSelect"),
    quizModeSelect: document.getElementById("quizModeSelect"),
    startQuizBtn: document.getElementById("startQuizBtn"),
    quizSetupError: document.getElementById("quizSetupError"),
    quizActivePanel: document.getElementById("quizActivePanel"),
    quizQuestionCounter: document.getElementById("quizQuestionCounter"),
    quizLiveScore: document.getElementById("quizLiveScore"),
    quizProgressFill: document.getElementById("quizProgressFill"),
    quizDirectionLabel: document.getElementById("quizDirectionLabel"),
    quizQuestionText: document.getElementById("quizQuestionText"),
    quizPronunciation: document.getElementById("quizPronunciation"),
    quizSpeakBtn: document.getElementById("quizSpeakBtn"),
    quizChoices: document.getElementById("quizChoices"),
    quizFeedback: document.getElementById("quizFeedback"),
    quitQuizBtn: document.getElementById("quitQuizBtn"),
    nextQuestionBtn: document.getElementById("nextQuestionBtn"),
    quizResultPanel: document.getElementById("quizResultPanel"),
    resultScoreCircle: document.getElementById("resultScoreCircle"),
    resultHeadline: document.getElementById("resultHeadline"),
    resultSummary: document.getElementById("resultSummary"),
    missedWordsSection: document.getElementById("missedWordsSection"),
    missedWordsList: document.getElementById("missedWordsList"),
    backToLearnBtn: document.getElementById("backToLearnBtn"),
    retakeQuizBtn: document.getElementById("retakeQuizBtn"),
    // Progress
    statMastered: document.getElementById("statMastered"),
    statTotalCards: document.getElementById("statTotalCards"),
    statDaily: document.getElementById("statDaily"),
    statDailyFoot: document.getElementById("statDailyFoot"),
    statQuizzes: document.getElementById("statQuizzes"),
    statAvgScore: document.getElementById("statAvgScore"),
    statBestScore: document.getElementById("statBestScore"),
    statStreakFoot: document.getElementById("statStreakFoot"),
    categoryProgressSub: document.getElementById("categoryProgressSub"),
    categoryProgressList: document.getElementById("categoryProgressList"),
    wordBankCount: document.getElementById("wordBankCount"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    wordSearchInput: document.getElementById("wordSearchInput"),
    wordStatusFilter: document.getElementById("wordStatusFilter"),
    wordBankList: document.getElementById("wordBankList"),
    // Modals
    addCardModalBackdrop: document.getElementById("addCardModalBackdrop"),
    closeAddCardBtn: document.getElementById("closeAddCardBtn"),
    cancelAddCardBtn: document.getElementById("cancelAddCardBtn"),
    addCardForm: document.getElementById("addCardForm"),
    newCardLang: document.getElementById("newCardLang"),
    newCardCategory: document.getElementById("newCardCategory"),
    newCardTerm: document.getElementById("newCardTerm"),
    newCardTranslation: document.getElementById("newCardTranslation"),
    newCardPronunciation: document.getElementById("newCardPronunciation"),
    newCardExample: document.getElementById("newCardExample"),
    newCardExampleEn: document.getElementById("newCardExampleEn"),
    addCardError: document.getElementById("addCardError"),
    confirmModalBackdrop: document.getElementById("confirmModalBackdrop"),
    confirmTitle: document.getElementById("confirmTitle"),
    confirmMessage: document.getElementById("confirmMessage"),
    closeConfirmBtn: document.getElementById("closeConfirmBtn"),
    cancelConfirmBtn: document.getElementById("cancelConfirmBtn"),
    executeConfirmBtn: document.getElementById("executeConfirmBtn"),
    toast: document.getElementById("toast")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state = {
            ...defaultState(),
            ...parsed,
            customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
            activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : [],
            quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : []
          };
        }
      }
    } catch (_) {
      state = defaultState();
    }
    if (!LANGUAGES[state.selectedLang]) {
      state.selectedLang = "spanish";
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota errors.
    }
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("visible"), 2200);
  }

  function allCardsForLang(lang) {
    return [
      ...BUILTIN_CARDS.filter((c) => c.lang === lang),
      ...state.customCards.filter((c) => c.lang === lang)
    ];
  }

  function rebuildDeck(preserveCurrent) {
    const prevId = preserveCurrent && deck[currentIndex] ? deck[currentIndex].id : null;
    const base = allCardsForLang(state.selectedLang);
    deck = selectedCategory === "All"
      ? base
      : base.filter((c) => c.category === selectedCategory);

    if (prevId) {
      const idx = deck.findIndex((c) => c.id === prevId);
      currentIndex = idx >= 0 ? idx : 0;
    } else {
      currentIndex = 0;
    }
    isFlipped = false;
  }

  function recordActivityDay() {
    const today = toLocalDate(new Date());
    if (!state.activeDays.includes(today)) {
      state.activeDays.push(today);
    }
  }

  function calculateStreak() {
    const set = new Set(state.activeDays);
    let cursor = toLocalDate(new Date());
    if (!set.has(cursor)) {
      cursor = addDays(cursor, -1);
    }
    let streak = 0;
    while (set.has(cursor)) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }

  function speakText(text, langKey) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      showToast("Audio pronunciation is not supported in this browser");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = LANGUAGES[langKey] ? LANGUAGES[langKey].speechLang : "en-US";
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast("Could not play pronunciation audio");
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function updateHeaderBadges() {
    const today = toLocalDate(new Date());
    const daily = state.dailyCounts[today] || 0;
    const streak = calculateStreak();
    els.streakBadge.textContent = `${streak} day streak`;
    els.dailyGoalBadge.textContent = `${daily} / ${DAILY_GOAL} daily`;
    els.languageSelect.value = state.selectedLang;
    els.quizLangName.textContent = LANGUAGES[state.selectedLang].label;
  }

  function renderLearn() {
    els.catPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === selectedCategory);
    });

    const masteredInDeck = deck.filter((c) => state.statusById[c.id] === "mastered").length;
    const pct = deck.length > 0 ? Math.round((masteredInDeck / deck.length) * 100) : 0;
    els.lessonProgressFill.style.width = `${pct}%`;
    els.lessonProgressText.textContent = `${pct}% mastered`;

    if (deck.length === 0) {
      els.cardCounter.textContent = "0 cards";
      els.cardCategoryFront.textContent = selectedCategory;
      els.cardCategoryBack.textContent = selectedCategory;
      els.cardStatusFront.textContent = "Empty";
      els.cardStatusFront.className = "chip chip-status";
      els.cardTerm.textContent = "No cards here yet";
      els.cardPronunciation.textContent = "Click + Add Card to create one!";
      els.cardTranslation.textContent = "—";
      els.cardExampleTarget.textContent = "";
      els.cardExampleEnglish.textContent = "";
      els.flashcard.classList.remove("is-flipped");
      els.flipCardBtn.disabled = true;
      els.prevCardBtn.disabled = true;
      els.nextCardBtn.disabled = true;
      els.markPracticeBtn.disabled = true;
      els.markMasteredBtn.disabled = true;
      return;
    }

    const card = deck[currentIndex];
    const status = state.statusById[card.id] || "new";

    els.cardCounter.textContent = `Card ${currentIndex + 1} of ${deck.length}`;
    els.cardCategoryFront.textContent = card.category === "Travel" ? "Travel & Food" : card.category;
    els.cardCategoryBack.textContent = els.cardCategoryFront.textContent;

    els.cardStatusFront.textContent = status === "mastered" ? "Mastered" : status === "practice" ? "Needs Practice" : "New";
    els.cardStatusFront.className = "chip chip-status" + (status === "mastered" ? " status-mastered" : status === "practice" ? " status-practice" : "");

    els.cardTerm.textContent = card.term;
    els.cardPronunciation.textContent = card.pronunciation || "Tap Listen for pronunciation";
    els.cardTranslation.textContent = card.translation;
    els.cardExampleTarget.textContent = card.example || `Example not added for "${card.term}".`;
    els.cardExampleEnglish.textContent = card.exampleEn || "";

    els.flashcard.classList.toggle("is-flipped", isFlipped);
    els.flipCardBtn.textContent = isFlipped ? "Show Front" : "Show Answer";

    els.flipCardBtn.disabled = false;
    els.prevCardBtn.disabled = deck.length <= 1;
    els.nextCardBtn.disabled = deck.length <= 1;
    els.markPracticeBtn.disabled = false;
    els.markMasteredBtn.disabled = false;
  }

  function flipCard() {
    if (deck.length === 0) return;
    isFlipped = !isFlipped;
    els.flashcard.classList.toggle("is-flipped", isFlipped);
    els.flipCardBtn.textContent = isFlipped ? "Show Front" : "Show Answer";
  }

  function moveCard(delta) {
    if (deck.length <= 1) return;
    currentIndex = (currentIndex + delta + deck.length) % deck.length;
    isFlipped = false;
    renderLearn();
  }

  function markCardStatus(newStatus) {
    if (deck.length === 0) return;
    const card = deck[currentIndex];
    const prev = state.statusById[card.id];
    state.statusById[card.id] = newStatus;

    recordActivityDay();
    if (newStatus === "mastered" && prev !== "mastered") {
      const today = toLocalDate(new Date());
      state.dailyCounts[today] = (state.dailyCounts[today] || 0) + 1;
      showToast("Marked as learned!");
    } else if (newStatus === "practice") {
      showToast("Added to practice list");
    }

    saveState();
    updateHeaderBadges();
    if (deck.length > 1) {
      currentIndex = (currentIndex + 1) % deck.length;
      isFlipped = false;
    }
    renderLearn();
  }

  // ---- QUIZ LOGIC ----
  function showQuizPanel(which) {
    els.quizSetupPanel.classList.toggle("hidden", which !== "setup");
    els.quizActivePanel.classList.toggle("hidden", which !== "active");
    els.quizResultPanel.classList.toggle("hidden", which !== "result");
  }

  function startQuiz() {
    const category = els.quizCategorySelect.value;
    const desiredLen = Number(els.quizLengthSelect.value) || 8;
    const mode = els.quizModeSelect.value;
    const langCards = allCardsForLang(state.selectedLang);
    const pool = category === "All"
      ? langCards
      : langCards.filter((c) => c.category === category);

    if (pool.length < 4) {
      els.quizSetupError.classList.remove("hidden");
      return;
    }
    els.quizSetupError.classList.add("hidden");

    const selected = shuffleArray(pool).slice(0, Math.min(desiredLen, pool.length));
    const questions = selected.map((card) => {
      const direction = mode === "mixed"
        ? (Math.random() < 0.5 ? "toEnglish" : "toTarget")
        : mode;

      const distractors = shuffleArray(langCards.filter((c) => c.id !== card.id)).slice(0, 3);
      const options = shuffleArray([card, ...distractors]).map((opt) => ({
        id: opt.id,
        label: direction === "toEnglish" ? opt.translation : opt.term
      }));

      return {
        card,
        direction,
        options,
        answered: false
      };
    });

    quiz = {
      lang: state.selectedLang,
      questions,
      index: 0,
      score: 0,
      missed: []
    };

    showQuizPanel("active");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = quiz.questions[quiz.index];
    const total = quiz.questions.length;

    els.quizQuestionCounter.textContent = `Question ${quiz.index + 1} of ${total}`;
    els.quizLiveScore.textContent = `Score: ${quiz.score}`;
    els.quizProgressFill.style.width = `${Math.round((quiz.index / total) * 100)}%`;

    if (q.direction === "toEnglish") {
      els.quizDirectionLabel.textContent = "Choose the English translation";
      els.quizQuestionText.textContent = q.card.term;
      els.quizPronunciation.textContent = q.card.pronunciation || "";
      els.quizPronunciation.classList.remove("hidden");
      els.quizSpeakBtn.classList.remove("hidden");
    } else {
      els.quizDirectionLabel.textContent = `How do you say this in ${LANGUAGES[quiz.lang].label}?`;
      els.quizQuestionText.textContent = q.card.translation;
      els.quizPronunciation.classList.add("hidden");
      els.quizSpeakBtn.classList.add("hidden");
    }

    els.quizFeedback.classList.add("hidden");
    els.nextQuestionBtn.classList.add("hidden");
    els.quizChoices.innerHTML = "";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-choice";
      btn.textContent = opt.label;
      btn.addEventListener("click", () => handleQuizAnswer(opt, btn));
      els.quizChoices.appendChild(btn);
    });
  }

  function handleQuizAnswer(chosen, clickedBtn) {
    const q = quiz.questions[quiz.index];
    if (q.answered) return;
    q.answered = true;

    const isCorrect = chosen.id === q.card.id;
    const buttons = els.quizChoices.querySelectorAll(".quiz-choice");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (q.options[idx].id === q.card.id) {
        btn.classList.add("is-correct");
      }
    });

    if (isCorrect) {
      quiz.score += 1;
      els.quizLiveScore.textContent = `Score: ${quiz.score}`;
      els.quizFeedback.textContent = "Correct! Nice work.";
      els.quizFeedback.className = "quiz-feedback correct";
    } else {
      clickedBtn.classList.add("is-wrong");
      quiz.missed.push(q.card);
      const rightAnswer = q.direction === "toEnglish" ? q.card.translation : q.card.term;
      els.quizFeedback.textContent = `Not quite — the correct answer is "${rightAnswer}".`;
      els.quizFeedback.className = "quiz-feedback wrong";
    }

    els.nextQuestionBtn.textContent =
      quiz.index === quiz.questions.length - 1 ? "See Results →" : "Next Question →";
    els.nextQuestionBtn.classList.remove("hidden");
  }

  function finishQuiz() {
    const total = quiz.questions.length;
    const pct = Math.round((quiz.score / total) * 100);

    recordActivityDay();
    state.quizHistory.push({
      lang: quiz.lang,
      score: quiz.score,
      total,
      pct,
      date: toLocalDate(new Date())
    });
    saveState();
    updateHeaderBadges();

    els.resultScoreCircle.textContent = `${pct}%`;
    els.resultHeadline.textContent = pct >= 80 ? "Awesome work!" : pct >= 50 ? "Good progress!" : "Keep practicing!";
    els.resultSummary.textContent = `You answered ${quiz.score} out of ${total} questions correctly.`;

    els.missedWordsList.innerHTML = "";
    if (quiz.missed.length > 0) {
      els.missedWordsSection.classList.remove("hidden");
      quiz.missed.forEach((card) => {
        const item = document.createElement("div");
        item.className = "missed-item";
        const left = document.createElement("strong");
        left.textContent = card.term;
        const right = document.createElement("span");
        right.textContent = card.translation;
        item.append(left, right);
        els.missedWordsList.appendChild(item);
      });
    } else {
      els.missedWordsSection.classList.add("hidden");
    }

    showQuizPanel("result");
  }

  // ---- PROGRESS & WORD BANK ----
  function renderProgress() {
    const lang = state.selectedLang;
    const langCards = allCardsForLang(lang);
    const mastered = langCards.filter((c) => state.statusById[c.id] === "mastered").length;
    const today = toLocalDate(new Date());
    const daily = state.dailyCounts[today] || 0;
    const streak = calculateStreak();

    const langQuizzes = state.quizHistory.filter((q) => q.lang === lang);
    const avgPct = langQuizzes.length
      ? Math.round(langQuizzes.reduce((s, q) => s + q.pct, 0) / langQuizzes.length)
      : null;
    const bestPct = langQuizzes.length
      ? Math.max(...langQuizzes.map((q) => q.pct))
      : null;

    els.statMastered.textContent = String(mastered);
    els.statTotalCards.textContent = `of ${langCards.length} ${LANGUAGES[lang].label} cards`;
    els.statDaily.textContent = `${daily} / ${DAILY_GOAL}`;
    els.statDailyFoot.textContent = daily >= DAILY_GOAL ? "Daily goal reached!" : "cards learned today";
    els.statQuizzes.textContent = String(langQuizzes.length);
    els.statAvgScore.textContent = avgPct !== null ? `Avg score: ${avgPct}%` : "Avg score: —";
    els.statBestScore.textContent = bestPct !== null ? `${bestPct}%` : "—";
    els.statStreakFoot.textContent = `${streak} day streak`;

    els.categoryProgressSub.textContent = `Your progress in ${LANGUAGES[lang].label} across categories`;
    els.categoryProgressList.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const catCards = langCards.filter((c) => c.category === cat);
      const catMastered = catCards.filter((c) => state.statusById[c.id] === "mastered").length;
      const pct = catCards.length > 0 ? Math.round((catMastered / catCards.length) * 100) : 0;

      const row = document.createElement("div");
      row.className = "breakdown-row";

      const label = document.createElement("span");
      label.className = "breakdown-label";
      label.textContent = cat === "Travel" ? "Travel & Food" : cat;

      const track = document.createElement("div");
      track.className = "breakdown-track";
      const fill = document.createElement("div");
      fill.className = "breakdown-fill";
      fill.style.width = `${pct}%`;
      track.appendChild(fill);

      const stats = document.createElement("span");
      stats.className = "breakdown-stats";
      stats.textContent = `${catMastered}/${catCards.length} (${pct}%)`;

      row.append(label, track, stats);
      els.categoryProgressList.appendChild(row);
    });

    renderWordBank(langCards);
  }

  function renderWordBank(langCards) {
    const query = els.wordSearchInput.value.trim().toLowerCase();
    const statusFilter = els.wordStatusFilter.value;

    const filtered = langCards.filter((c) => {
      const st = state.statusById[c.id] || "new";
      if (statusFilter !== "All" && st !== statusFilter) return false;
      if (!query) return true;
      return (
        c.term.toLowerCase().includes(query) ||
        c.translation.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        (c.example || "").toLowerCase().includes(query)
      );
    });

    els.wordBankCount.textContent = `${filtered.length} of ${langCards.length} cards shown`;
    els.wordBankList.innerHTML = "";

    if (filtered.length === 0) {
      const p = document.createElement("p");
      p.className = "panel-sub";
      p.textContent = "No matching cards found.";
      els.wordBankList.appendChild(p);
      return;
    }

    filtered.forEach((card) => {
      const status = state.statusById[card.id] || "new";
      const isCustom = state.customCards.some((c) => c.id === card.id);

      const item = document.createElement("article");
      item.className = "word-item";

      const main = document.createElement("div");
      main.className = "word-main";

      const top = document.createElement("div");
      top.className = "word-top";
      const term = document.createElement("span");
      term.className = "word-term";
      term.textContent = card.term;
      const trans = document.createElement("span");
      trans.className = "word-trans";
      trans.textContent = `— ${card.translation}`;
      top.append(term, trans);

      const meta = document.createElement("p");
      meta.className = "word-meta";
      meta.textContent = `${card.category === "Travel" ? "Travel & Food" : card.category}${card.pronunciation ? " • " + card.pronunciation : ""}`;

      main.append(top, meta);

      const actions = document.createElement("div");
      actions.className = "word-actions";

      const listenBtn = document.createElement("button");
      listenBtn.type = "button";
      listenBtn.className = "btn btn-ghost btn-sm";
      listenBtn.textContent = "Listen";
      listenBtn.addEventListener("click", () => speakText(card.term, card.lang));

      const statusChip = document.createElement("span");
      statusChip.className = "chip chip-status" + (status === "mastered" ? " status-mastered" : status === "practice" ? " status-practice" : "");
      statusChip.textContent = status === "mastered" ? "Mastered" : status === "practice" ? "Practice" : "New";

      actions.append(listenBtn, statusChip);

      if (isCustom) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-danger-ghost btn-sm";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
          openConfirm(
            "Delete Custom Card?",
            `Remove "${card.term}" from your word bank?`,
            "Delete",
            () => {
              state.customCards = state.customCards.filter((c) => c.id !== card.id);
              delete state.statusById[card.id];
              saveState();
              rebuildDeck(false);
              render();
              showToast("Card deleted");
            }
          );
        });
        actions.appendChild(delBtn);
      }

      item.append(main, actions);
      els.wordBankList.appendChild(item);
    });
  }

  // ---- MODALS ----
  function openAddCardModal() {
    els.newCardLang.value = state.selectedLang;
    els.newCardCategory.value = selectedCategory === "All" ? "Vocabulary" : selectedCategory;
    els.newCardTerm.value = "";
    els.newCardTranslation.value = "";
    els.newCardPronunciation.value = "";
    els.newCardExample.value = "";
    els.newCardExampleEn.value = "";
    els.addCardError.classList.add("hidden");
    els.addCardModalBackdrop.classList.remove("hidden");
    els.newCardTerm.focus();
  }

  function closeAddCardModal() {
    els.addCardModalBackdrop.classList.add("hidden");
  }

  function handleAddCardSubmit(e) {
    e.preventDefault();
    const lang = els.newCardLang.value;
    const category = els.newCardCategory.value;
    const term = els.newCardTerm.value.trim();
    const translation = els.newCardTranslation.value.trim();
    const pronunciation = els.newCardPronunciation.value.trim();
    const example = els.newCardExample.value.trim();
    const exampleEn = els.newCardExampleEn.value.trim();

    if (!term || !translation) {
      els.addCardError.classList.remove("hidden");
      return;
    }

    const newCard = {
      id: "custom-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
      lang,
      category,
      term,
      translation,
      pronunciation,
      example,
      exampleEn
    };

    state.customCards.push(newCard);
    state.selectedLang = lang;
    saveState();
    closeAddCardModal();
    rebuildDeck(false);
    const idx = deck.findIndex((c) => c.id === newCard.id);
    if (idx >= 0) currentIndex = idx;
    render();
    showToast("Custom card added");
  }

  function openConfirm(title, message, confirmLabel, onConfirm) {
    els.confirmTitle.textContent = title;
    els.confirmMessage.textContent = message;
    els.executeConfirmBtn.textContent = confirmLabel;
    pendingConfirmAction = onConfirm;
    els.confirmModalBackdrop.classList.remove("hidden");
    els.executeConfirmBtn.focus();
  }

  function closeConfirm() {
    pendingConfirmAction = null;
    els.confirmModalBackdrop.classList.add("hidden");
  }

  function renderDashboard() {
    const langKey = state.selectedLang;
    const langInfo = LANGUAGES[langKey];
    const langCards = allCardsForLang(langKey);
    const mastered = langCards.filter((c) => state.statusById[c.id] === "mastered").length;
    const masteryPct = langCards.length > 0 ? Math.round((mastered / langCards.length) * 100) : 0;
    const today = toLocalDate(new Date());
    const daily = state.dailyCounts[today] || 0;
    const dailyPct = Math.min(100, Math.round((daily / DAILY_GOAL) * 100));
    const streak = calculateStreak();
    const langQuizzes = state.quizHistory.filter((q) => q.lang === langKey);
    const avgPct = langQuizzes.length
      ? Math.round(langQuizzes.reduce((s, q) => s + q.pct, 0) / langQuizzes.length)
      : null;

    // Hero banner
    els.heroEyebrow.textContent = `${langInfo.flag} ${langInfo.label} • Active Course`;
    els.heroTitle.textContent = daily >= DAILY_GOAL
      ? `Daily goal complete — keep going!`
      : `Ready for your ${langInfo.label} lesson?`;
    els.heroSubtitle.textContent = masteryPct >= 100
      ? `You've mastered every ${langInfo.label} card! Try a quiz or add custom phrases.`
      : `You've mastered ${mastered} of ${langCards.length} cards. Practice a few minutes a day to build your streak.`;

    // Circular progress ring (r = 50 -> circumference = 314.16)
    const circumference = 314.16;
    const offset = circumference - (masteryPct / 100) * circumference;
    els.heroRingFill.style.strokeDashoffset = String(offset);
    els.heroRingPct.textContent = `${masteryPct}%`;

    // KPI Cards
    els.dashMastered.textContent = String(mastered);
    els.dashMasteredFill.style.width = `${masteryPct}%`;
    els.dashMasteredFoot.textContent = `of ${langCards.length} ${langInfo.label} cards`;

    els.dashDaily.textContent = `${daily} / ${DAILY_GOAL}`;
    els.dashDailyFill.style.width = `${dailyPct}%`;
    els.dashDailyFoot.textContent = daily >= DAILY_GOAL ? "Goal crushed today!" : `${DAILY_GOAL - daily} more to hit today's goal`;

    els.dashStreak.textContent = `${streak} ${streak === 1 ? "day" : "days"}`;
    els.dashStreakFill.style.width = `${Math.min(100, streak * 14)}%`;
    els.dashStreakFoot.textContent = streak > 0 ? "You're on a roll!" : "Learn 1 card to start a streak";

    els.dashAccuracy.textContent = avgPct !== null ? `${avgPct}%` : "—";
    els.dashAccuracyFill.style.width = `${avgPct !== null ? avgPct : 0}%`;
    els.dashQuizzesFoot.textContent = `${langQuizzes.length} ${langQuizzes.length === 1 ? "quiz" : "quizzes"} taken`;

    // 4-Language Quick-Switch Grid
    els.dashLangGrid.innerHTML = "";
    Object.entries(LANGUAGES).forEach(([key, info]) => {
      const cards = allCardsForLang(key);
      const done = cards.filter((c) => state.statusById[c.id] === "mastered").length;
      const pct = cards.length > 0 ? Math.round((done / cards.length) * 100) : 0;
      const isAct = key === langKey;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-card" + (isAct ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(isAct));

      const top = document.createElement("div");
      top.className = "lang-card-top";
      const flag = document.createElement("span");
      flag.className = "lang-flag";
      flag.textContent = info.flag;
      top.appendChild(flag);
      if (isAct) {
        const badge = document.createElement("span");
        badge.className = "lang-active-dot";
        badge.textContent = "Active";
        top.appendChild(badge);
      }

      const name = document.createElement("span");
      name.className = "lang-name";
      name.textContent = info.label;

      const greet = document.createElement("span");
      greet.className = "lang-greeting";
      greet.textContent = info.greeting;

      const track = document.createElement("div");
      track.className = "progress-track lang-mini-track";
      const fill = document.createElement("div");
      fill.className = "progress-fill fill-indigo";
      fill.style.width = `${pct}%`;
      track.appendChild(fill);

      const foot = document.createElement("span");
      foot.className = "lang-meta-foot";
      foot.textContent = `${done}/${cards.length} mastered (${pct}%)`;

      btn.append(top, name, greet, track, foot);
      btn.addEventListener("click", () => {
        if (state.selectedLang === key) return;
        state.selectedLang = key;
        saveState();
        selectedCategory = "All";
        rebuildDeck(false);
        render();
        showToast(`Switched to ${info.label}`);
      });

      els.dashLangGrid.appendChild(btn);
    });

    // Category Lessons Grid
    els.dashCatSubtitle.textContent = `Jump directly into a topic in ${langInfo.label}`;
    els.dashCategoryGrid.innerHTML = "";
    CATEGORIES.forEach((catKey) => {
      const meta = CATEGORY_META[catKey];
      const catCards = langCards.filter((c) => c.category === catKey);
      const done = catCards.filter((c) => state.statusById[c.id] === "mastered").length;
      const pct = catCards.length > 0 ? Math.round((done / catCards.length) * 100) : 0;

      const cardBtn = document.createElement("button");
      cardBtn.type = "button";
      cardBtn.className = "cat-lesson-card";

      const head = document.createElement("div");
      head.className = "cat-card-head";
      const icon = document.createElement("span");
      icon.className = "cat-emoji";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = meta.icon;
      const count = document.createElement("span");
      count.className = "cat-count-chip";
      count.textContent = `${done}/${catCards.length}`;
      head.append(icon, count);

      const title = document.createElement("span");
      title.className = "cat-card-title";
      title.textContent = meta.label;

      const desc = document.createElement("p");
      desc.className = "cat-card-desc";
      desc.textContent = meta.desc;

      const track = document.createElement("div");
      track.className = "progress-track lang-mini-track";
      const fill = document.createElement("div");
      fill.className = "progress-fill fill-teal";
      fill.style.width = `${pct}%`;
      track.appendChild(fill);

      const cta = document.createElement("span");
      cta.className = "cat-card-cta";
      cta.textContent = "Practice topic →";

      cardBtn.append(head, title, desc, track, cta);
      cardBtn.addEventListener("click", () => {
        selectedCategory = catKey;
        activeTab = "learn";
        rebuildDeck(false);
        render();
      });

      els.dashCategoryGrid.appendChild(cardBtn);
    });

    // Word Spotlight (deterministic daily pick per language)
    if (langCards.length > 0) {
      const dayNum = Math.floor(Date.now() / 86400000);
      spotlightCard = langCards[dayNum % langCards.length];
      els.spotlightTerm.textContent = spotlightCard.term;
      els.spotlightPron.textContent = spotlightCard.pronunciation || "Tap Listen for pronunciation";
      els.spotlightTrans.textContent = spotlightCard.translation;
      els.spotlightExample.textContent = spotlightCard.example || spotlightCard.exampleEn || "";
    }

    // Recent Quizzes
    els.dashRecentQuizzes.innerHTML = "";
    const recent = state.quizHistory.slice(-4).reverse();
    if (recent.length === 0) {
      const p = document.createElement("p");
      p.className = "empty-mini";
      p.textContent = "No quizzes completed yet. Take a quick quiz to track your scores here!";
      els.dashRecentQuizzes.appendChild(p);
    } else {
      recent.forEach((q) => {
        const info = LANGUAGES[q.lang] || { label: q.lang, flag: "🌐" };
        const row = document.createElement("div");
        row.className = "recent-quiz-row";

        const meta = document.createElement("div");
        meta.className = "recent-quiz-meta";
        const name = document.createElement("strong");
        name.textContent = `${info.flag} ${info.label} Quiz`;
        const date = document.createElement("span");
        date.textContent = `${q.score}/${q.total} correct • ${q.date}`;
        meta.append(name, date);

        const badge = document.createElement("span");
        badge.className = "recent-quiz-score" + (q.pct >= 80 ? " high" : "");
        badge.textContent = `${q.pct}%`;

        row.append(meta, badge);
        els.dashRecentQuizzes.appendChild(row);
      });
    }
  }

  function render() {
    updateHeaderBadges();
    els.dashboardView.classList.toggle("hidden", activeTab !== "dashboard");
    els.learnView.classList.toggle("hidden", activeTab !== "learn");
    els.quizView.classList.toggle("hidden", activeTab !== "quiz");
    els.progressView.classList.toggle("hidden", activeTab !== "progress");

    els.tabPills.forEach((pill) => {
      const isAct = pill.dataset.tab === activeTab;
      pill.classList.toggle("active", isAct);
      pill.setAttribute("aria-selected", String(isAct));
    });

    if (activeTab === "dashboard") {
      renderDashboard();
    } else if (activeTab === "learn") {
      renderLearn();
    } else if (activeTab === "progress") {
      renderProgress();
    }
  }

  function attachEvents() {
    els.languageSelect.addEventListener("change", (e) => {
      state.selectedLang = e.target.value;
      saveState();
      selectedCategory = "All";
      rebuildDeck(false);
      if (activeTab === "quiz") showQuizPanel("setup");
      render();
    });

    els.heroStartLessonBtn.addEventListener("click", () => {
      activeTab = "learn";
      selectedCategory = "All";
      rebuildDeck(false);
      render();
    });

    els.heroStartQuizBtn.addEventListener("click", () => {
      activeTab = "quiz";
      showQuizPanel("setup");
      render();
    });

    els.dashQuizShortcutBtn.addEventListener("click", () => {
      activeTab = "quiz";
      showQuizPanel("setup");
      render();
    });

    els.spotlightSpeakBtn.addEventListener("click", () => {
      if (spotlightCard) speakText(spotlightCard.term, spotlightCard.lang);
    });

    els.tabPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeTab = pill.dataset.tab;
        if (activeTab === "quiz" && !quiz) showQuizPanel("setup");
        render();
      });
    });

    els.catPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        selectedCategory = pill.dataset.category;
        rebuildDeck(false);
        renderLearn();
      });
    });

    els.shuffleDeckBtn.addEventListener("click", () => {
      if (deck.length <= 1) return;
      deck = shuffleArray(deck);
      currentIndex = 0;
      isFlipped = false;
      renderLearn();
      showToast("Deck shuffled");
    });

    els.flashcard.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      flipCard();
    });

    els.flipCardBtn.addEventListener("click", flipCard);
    els.prevCardBtn.addEventListener("click", () => moveCard(-1));
    els.nextCardBtn.addEventListener("click", () => moveCard(1));
    els.markPracticeBtn.addEventListener("click", () => markCardStatus("practice"));
    els.markMasteredBtn.addEventListener("click", () => markCardStatus("mastered"));

    els.speakFrontBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (deck[currentIndex]) speakText(deck[currentIndex].term, deck[currentIndex].lang);
    });
    els.speakBackBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (deck[currentIndex]) speakText(deck[currentIndex].term, deck[currentIndex].lang);
    });

    // Quiz events
    els.startQuizBtn.addEventListener("click", startQuiz);
    els.quizSpeakBtn.addEventListener("click", () => {
      if (quiz && quiz.questions[quiz.index]) {
        const card = quiz.questions[quiz.index].card;
        speakText(card.term, card.lang);
      }
    });
    els.nextQuestionBtn.addEventListener("click", () => {
      if (!quiz) return;
      if (quiz.index < quiz.questions.length - 1) {
        quiz.index += 1;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    });
    els.quitQuizBtn.addEventListener("click", () => {
      quiz = null;
      showQuizPanel("setup");
    });
    els.retakeQuizBtn.addEventListener("click", startQuiz);
    els.backToLearnBtn.addEventListener("click", () => {
      activeTab = "learn";
      render();
    });

    // Progress events
    els.wordSearchInput.addEventListener("input", () => renderWordBank(allCardsForLang(state.selectedLang)));
    els.wordStatusFilter.addEventListener("change", () => renderWordBank(allCardsForLang(state.selectedLang)));
    els.resetProgressBtn.addEventListener("click", () => {
      openConfirm(
        "Reset Learning Progress?",
        "This will clear mastery statuses, quiz history, and streak data. Custom cards will be kept.",
        "Reset Progress",
        () => {
          state.statusById = {};
          state.dailyCounts = {};
          state.activeDays = [];
          state.quizHistory = [];
          saveState();
          render();
          showToast("Progress reset");
        }
      );
    });

    // Modals
    els.openAddCardBtn.addEventListener("click", openAddCardModal);
    els.closeAddCardBtn.addEventListener("click", closeAddCardModal);
    els.cancelAddCardBtn.addEventListener("click", closeAddCardModal);
    els.addCardForm.addEventListener("submit", handleAddCardSubmit);

    els.closeConfirmBtn.addEventListener("click", closeConfirm);
    els.cancelConfirmBtn.addEventListener("click", closeConfirm);
    els.executeConfirmBtn.addEventListener("click", () => {
      const fn = pendingConfirmAction;
      closeConfirm();
      if (typeof fn === "function") fn();
    });

    els.addCardModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.addCardModalBackdrop) closeAddCardModal();
    });
    els.confirmModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.confirmModalBackdrop) closeConfirm();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAddCardModal();
        closeConfirm();
        return;
      }
      const inModal = !els.addCardModalBackdrop.classList.contains("hidden") || !els.confirmModalBackdrop.classList.contains("hidden");
      const inInput = ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName);
      if (inModal || inInput || activeTab !== "learn") return;

      if (e.code === "Space") {
        e.preventDefault();
        flipCard();
      } else if (e.key === "ArrowRight") {
        moveCard(1);
      } else if (e.key === "ArrowLeft") {
        moveCard(-1);
      }
    });
  }

  loadState();
  rebuildDeck(false);
  attachEvents();
  render();
})();
