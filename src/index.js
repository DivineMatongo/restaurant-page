import "./styles.css";
import loadHomepage from "./homepage.js";
import loadMenu from "./menu.js";

const content = document.querySelector("#content");
const navBar = document.querySelector("header > nav");

const tabButtons = {
    home: {
        button: document.querySelector(".home-tab"),
        loader: loadHomepage
    },
    menu: {
        button: document.querySelector(".menu-tab"),
        loader: loadMenu
    },
    about: {
        button: document.querySelector(".about-tab"),
        loader: ""
    },
    contact: {
        button: document.querySelector(".contact-tab"),
        loader: ""
    }
}

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("active-tab")) {
        return;
    } else if (e.target.classList.contains("hero-button")) {
        tabButtons.menu.button.click();
    } else {
        const clickedText = e.target.textContent.toLowerCase();
        if (clickedText in tabButtons) {
            changeTab(clickedText);
        }
    }
});

function markActiveTab(tab) {
    Array.from(navBar.children).forEach((button) => {
        button.classList.remove("active-tab");
    });
    const activatedTab = tabButtons[tab].button;
    activatedTab.classList.add("active-tab");
}

function changeTab(tab) {
    markActiveTab(tab);
    content.textContent = "";
    const targetTab = tabButtons[tab];
    targetTab.loader();
}

loadHomepage();