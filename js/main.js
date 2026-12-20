
/* =========================================
   1. TRANSLATIONS
========================================= */

const translations = {

    en: {
        siteName: "Spanish Cuisine",
        dishesButton: "Dishes",
        settings: "Settings",

        theme: "Theme",
        light: "Light",
        dark: "Dark",

        fontSize: "Font size",
        small: "Small",
        medium: "Medium",
        large: "Large",

        language: "Language",

        welcomeLabel: "A journey through Spanish cuisine",
        heroTitle: "Spanish National Cuisine",
        heroSubtitle: "Discover traditional Spanish dishes, learn how to prepare them and enjoy the experience together!",
        exploreButton: "Explore the dishes →",

        aboutLabel: "About our event",
        aboutTitle: "Cooking Spanish National Cuisine",
        aboutDescription: "Welcome to our Spanish cooking project! During this event, we will explore the traditional cuisine of Spain by preparing several popular dishes together. From delicious paella to sweet churros, we will discover new flavours, learn cooking techniques and have fun!",

        feature1Title: "Learn to cook",
        feature1Text: "Discover traditional Spanish recipes and cooking techniques.",

        feature2Title: "Explore Spanish culture",
        feature2Text: "Learn about Spain through its food and culinary traditions.",

        feature3Title: "Cook together",
        feature3Text: "Work as a team and enjoy the results of your cooking!",

        scheduleLabel: "Plan your visit",
        scheduleTitle: "Event Schedule",
        scheduleDescription: "Here's what we have planned for the event.",

        time: "Time",
        activity: "Activity",
        location: "Location",

        activity1: "Gathering",
        location1: "Room 314",

        activity2: "Preparation for cooking",
        location2: "Kitchen",

        activity3: "Cooking",
        location3: "Kitchen",

        closingTitle: "Ready to discover Spanish cuisine?",
        closingText: "Explore our dishes and get ready to cook!",

        footerText: "Spanish National Cuisine — Learn. Cook. Have fun!"
    },


    ru: {
        siteName: "Испанская кухня",
        dishesButton: "Блюда",
        settings: "Настройки",

        theme: "Тема",
        light: "Светлая",
        dark: "Тёмная",

        fontSize: "Размер шрифта",
        small: "Маленький",
        medium: "Средний",
        large: "Большой",

        language: "Язык",

        welcomeLabel: "Путешествие в мир испанской кухни",
        heroTitle: "Национальная кухня Испании",
        heroSubtitle: "Откройте для себя традиционные испанские блюда, научитесь их готовить и насладитесь совместным опытом!",
        exploreButton: "Посмотреть блюда →",

        aboutLabel: "О нашем мероприятии",
        aboutTitle: "Готовим блюда национальной кухни Испании",
        aboutDescription: "Добро пожаловать в наш проект по изучению испанской кухни! Во время мероприятия мы познакомимся с традиционной кухней Испании, приготовив вместе несколько популярных блюд. От вкуснейшей паэльи до сладких чуррос — нас ждут новые вкусы, кулинарные техники и хорошее настроение!",

        feature1Title: "Учимся готовить",
        feature1Text: "Знакомимся с традиционными испанскими рецептами и кулинарными техниками.",

        feature2Title: "Изучаем культуру Испании",
        feature2Text: "Узнаём об Испании через её еду и кулинарные традиции.",

        feature3Title: "Готовим вместе",
        feature3Text: "Работаем в команде и наслаждаемся результатами нашей работы!",

        scheduleLabel: "План мероприятия",
        scheduleTitle: "Расписание мероприятия",
        scheduleDescription: "Вот что запланировано на нашем мероприятии.",

        time: "Время",
        activity: "Занятие",
        location: "Место",

        activity1: "Сбор участников",
        location1: "Кабинет 314",

        activity2: "Подготовка к приготовлению",
        location2: "Кухня",

        activity3: "Приготовление блюд",
        location3: "Кухня",

        closingTitle: "Готовы открыть для себя испанскую кухню?",
        closingText: "Изучите наши блюда и приготовьтесь к готовке!",

        footerText: "Испанская национальная кухня — Учимся. Готовим. Веселимся!"
    },


    es: {
        siteName: "Cocina Española",
        dishesButton: "Platos",
        settings: "Configuración",

        theme: "Tema",
        light: "Claro",
        dark: "Oscuro",

        fontSize: "Tamaño de letra",
        small: "Pequeño",
        medium: "Mediano",
        large: "Grande",

        language: "Idioma",

        welcomeLabel: "Un viaje por la cocina española",
        heroTitle: "Cocina Nacional Española",
        heroSubtitle: "Descubre los platos tradicionales españoles, aprende a prepararlos y disfruta de la experiencia con los demás.",
        exploreButton: "Descubrir los platos →",

        aboutLabel: "Sobre nuestro evento",
        aboutTitle: "Cocinando platos tradicionales españoles",
        aboutDescription: "¡Bienvenidos a nuestro proyecto de cocina española! Durante este evento, descubriremos la gastronomía tradicional de España preparando juntos varios platos populares. Desde una deliciosa paella hasta unos dulces churros, descubriremos nuevos sabores, aprenderemos técnicas culinarias y nos divertiremos.",

        feature1Title: "Aprender a cocinar",
        feature1Text: "Descubre recetas tradicionales españolas y técnicas de cocina.",

        feature2Title: "Explorar la cultura española",
        feature2Text: "Conoce España a través de su gastronomía y sus tradiciones culinarias.",

        feature3Title: "Cocinar juntos",
        feature3Text: "Trabaja en equipo y disfruta de los resultados de nuestra cocina.",

        scheduleLabel: "Planifica tu visita",
        scheduleTitle: "Programa del evento",
        scheduleDescription: "Esto es lo que hemos preparado para el evento.",

        time: "Hora",
        activity: "Actividad",
        location: "Lugar",

        activity1: "Encuentro",
        location1: "Aula 314",

        activity2: "Preparación para cocinar",
        location2: "Cocina",

        activity3: "Cocinar",
        location3: "Cocina",

        closingTitle: "¿Listo para descubrir la cocina española?",
        closingText: "¡Explora nuestros platos y prepárate para cocinar!",

        footerText: "Cocina Nacional Española — Aprende. Cocina. ¡Diviértete!"
    }

};


/* =========================================
   2. ELEMENTS
========================================= */

const settingsButton = document.getElementById("settingsButton");
const settingsPanel = document.getElementById("settingsPanel");

const themeSelect = document.getElementById("themeSelect");
const fontSizeSelect = document.getElementById("fontSizeSelect");
const languageSelect = document.getElementById("languageSelect");


/* =========================================
   3. SETTINGS MENU
========================================= */

settingsButton.addEventListener("click", () => {

    const isOpen = !settingsPanel.hidden;

    settingsPanel.hidden = isOpen;

    settingsButton.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

});


// Close menu when clicking outside

document.addEventListener("click", (event) => {

    if (
        !settingsPanel.contains(event.target) &&
        !settingsButton.contains(event.target)
    ) {

        settingsPanel.hidden = true;

        settingsButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


// Close menu with Escape

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        settingsPanel.hidden = true;

        settingsButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


/* =========================================
   4. THEME
========================================= */

function applyTheme(theme) {

    document.documentElement.dataset.theme = theme;

    themeSelect.value = theme;

    localStorage.setItem("theme", theme);

}


themeSelect.addEventListener("change", () => {

    applyTheme(themeSelect.value);

});


/* =========================================
   5. FONT SIZE
========================================= */

function applyFontSize(size) {

    document.documentElement.dataset.fontSize = size;

    fontSizeSelect.value = size;

    localStorage.setItem("fontSize", size);

}


fontSizeSelect.addEventListener("change", () => {

    applyFontSize(fontSizeSelect.value);

});


/* =========================================
   6. LANGUAGE
========================================= */

function applyLanguage(language) {

    const dictionary = translations[language];

    if (!dictionary) return;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (dictionary[key] !== undefined) {

            element.textContent = dictionary[key];

        }

    });

    languageSelect.value = language;

    localStorage.setItem("language", language);

}


languageSelect.addEventListener("change", () => {

    applyLanguage(languageSelect.value);

});


/* =========================================
   7. LOAD SAVED SETTINGS
========================================= */

const savedTheme = localStorage.getItem("theme") || "light";

const savedFontSize = localStorage.getItem("fontSize") || "medium";

const savedLanguage = localStorage.getItem("language") || "en";


applyTheme(savedTheme);

applyFontSize(savedFontSize);

applyLanguage(savedLanguage);
