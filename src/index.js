import "./styles.css";
import createHome from "./homepage.js";

const content = document.querySelector("#content");
const navBar = document.querySelector("header > nav");

document.querySelector("nav").addEventListener("click",
    (e) => {
        if (e.target.textContent === "Home") {
            clearActiveTab();
            createHome();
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

createHome();