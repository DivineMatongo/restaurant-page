import "./styles.css";
import createHome from "./homepage.js";

const content = document.querySelector("#content");

document.querySelector("nav").addEventListener("click",
    (e) => {
        if (e.target.textContent === "Home") {
            content.textContent = "";
            createHome();
        }
    }
);