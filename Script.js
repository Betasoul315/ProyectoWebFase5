




// =========================
// MENÚ DINÁMICO PREMIUM
// =========================

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("nav-menu");
const header = document.getElementById("header");

// abrir/cerrar menú
toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
    toggle.classList.toggle("active");
});

// cerrar al hacer click en link
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
        toggle.classList.remove("active");
    });
});

// efecto scroll header
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// marcar link activo automáticamente
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add("active");
    }
});


// =========================
// MENSAJES MULTI-IDIOMA PRO
// =========================

const welcomeText = document.getElementById("welcome-text");
const buttons = document.querySelectorAll(".lang-btn");

const messages = {
    es: "Bienvenido a los festivales Matsuri de Japón",
    en: "Welcome to Japan's Matsuri festivals",
    fr: "Bienvenue aux festivals Matsuri du Japon"
};

// cambiar idioma con animación
function changeLanguage(lang) {

    // animación salida
    welcomeText.classList.add("hide");

    setTimeout(() => {
        welcomeText.textContent = messages[lang];
        welcomeText.classList.remove("hide");
    }, 300);

    // guardar preferencia
    localStorage.setItem("lang", lang);

    // botón activo
    buttons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.lang === lang) {
            btn.classList.add("active");
        }
    });
}

// eventos botones
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        changeLanguage(btn.dataset.lang);
    });
});

// idioma automático del navegador
window.addEventListener("DOMContentLoaded", () => {

    let savedLang = localStorage.getItem("lang");

    if (!savedLang) {
        const navLang = navigator.language;

        if (navLang.startsWith("es")) savedLang = "es";
        else if (navLang.startsWith("fr")) savedLang = "fr";
        else savedLang = "en";
    }

    changeLanguage(savedLang);
});