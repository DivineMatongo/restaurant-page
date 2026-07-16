import "./styles.css";
import loadHomepage from "./homepage.js";

const content = document.querySelector("#content");
const navBar = document.querySelector("header > nav");

document.querySelector("nav").addEventListener("click",
    (e) => {
        if (e.target.classList.contains("active-tab")) {
            return;
        } else if (e.target.textContent === "Home") {
            clearActiveTab();
            loadHomepage();
        } else {
            return;
        }
        e.target.classList.add("active-tab");
    }
);

function clearActiveTab() {
    content.textContent = "";
    Array.from(navBar.children).forEach((button) => {
        button.classList.remove("active-tab");
    });
}

loadHomepage();