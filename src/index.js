import "./styles.css";
import loadHomepage from "./homepage.js";
import loadMenu from "./menu.js";

const content = document.querySelector("#content");
const navBar = document.querySelector("header > nav");

// Maps button pressed in nav bar to the script that loads the tab
const tabButtons = {
    home: {
        button: document.querySelector(".home-tab"),
        loader: loadHomepage
    },
    menu: {
        button: document.querySelector(".menu-tab"),
        loader: loadMenu
    }
}

// Handler for catching clicks in the navigation bar (or the View Menu button)
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("active-tab")) {
        // Clicked tab already active
        return;
    } else if (e.target.classList.contains("hero-button")) {
        // User clicked View Menu button on Homepage
        tabButtons.menu.button.click();
    } else {
        const clickedText = e.target.textContent.toLowerCase();
        if (clickedText in tabButtons) {
            // User clicked tab in navigation bar
            changeTab(clickedText);
        }
    }
});

/**
 * Underlines the currently active tab in the navigation bar
 * @param {String} tab lowercase name of the tab that has been activated
 */
function markActiveTab(tab) {
    // active-tab class applies underline to an element in the CSS stylesheet
    Array.from(navBar.children).forEach((button) => {
        button.classList.remove("active-tab");
    });
    const activatedTab = tabButtons[tab].button; // Tab name in nav bar that is being activated
    activatedTab.classList.add("active-tab");
}

/**
 * Calls the respective script that loads a tab onto the display area
 * @param {String} tab lowercase name of the tab to be loaded
 */
function changeTab(tab) {
    markActiveTab(tab);
    content.textContent = ""; // clear display area
    const targetTab = tabButtons[tab];
    targetTab.loader(); // call tab's respective JS script
}

// Load homepage on startup
loadHomepage();