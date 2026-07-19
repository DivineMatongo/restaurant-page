import heroImage from "./images/restaurant-background.png"
import croissantImage from "./images/croissant.svg";
import friedLiverImage from "./images/fried-liver.svg";
import ruyLatteImage from "./images/ruy-latte.svg";
import aboutImage from "./images/about.png";
import gitIcon from "./images/git-icon.svg";
import gmailIcon from "./images/gmail-icon.svg";
import linkedInIcon from "./images/linked-in-icon.svg";

// Important classes for applying CSS rules
const HERO_TEXT = "hero-text";
const MENU_ITEM = "featured-menu-item";
const FOOTER_TEXT = "footer-text";

// Menu items to be shown on homepage
const featuredMenuItems = [
    {
        image: croissantImage,
        name: "En Croissant",
        description: "Golden croissants with a delictable crunchy crust, as you work your way to a warm, delicate center",
        price: "$4.50"
    },
    {
        image: friedLiverImage,
        name: "Fried Liver Sandwich",
        description: "Nutrient packed, iron rich sandwich, with tender fried liver, pepper, garlic, and salmon strips",
        price: "$11.99"
    },
    {
        image: ruyLatteImage,
        name: "Ruy Latte",
        description: "Original, mint chocolate flavor that you can never go wrong with, not unlike the Lopez!",
        price: "$3.50"
    }
];

export default function createHome() {
    const container = document.querySelector("#content");
    addHero(container);
    addFeaturedItems(container);
}

/**
 * Adds a hero section to the bottom of a provided node
 * @param {HTMLElement} container Node to append a hero section to
 */
function addHero(container) {
    const hero = document.createElement("div");
    hero.classList.add("hero");

    const heroHeading = document.createElement("h2");
    heroHeading.classList.add(HERO_TEXT);
    heroHeading.textContent = "YOUR NEXT MOVE AWAITS."
    hero.appendChild(heroHeading);

    const heroText = document.createElement("p");
    heroText.classList.add(HERO_TEXT);
    heroText.textContent = "Hot coffee and light bites for strategists."
    hero.appendChild(heroText);

    const viewMenu = document.createElement("button");
    viewMenu.textContent = "VIEW MENU";
    viewMenu.classList.add("hero-button")
    hero.appendChild(viewMenu);

    container.appendChild(hero);
}

/**
 * Appends a Featured Items section to the bottom of a node
 * @param {HTMLElement} container Element to append Featured Items section to
 */
function addFeaturedItems(container) {
    const featuredItemsContainer = document.createElement("div");
    featuredItemsContainer.classList.add("featured-items");

    const featuredHeading = document.createElement("h2");
    featuredHeading.textContent = "FEATURED ITEMS";
    featuredItemsContainer.appendChild(featuredHeading);

    // Load menu items from array and display in the Featured section
    featuredMenuItems.forEach((item) => {
        const menuItem = document.createElement("div");
        menuItem.classList.add(MENU_ITEM);

        const menuItemImage = document.createElement("img");
        menuItemImage.src = item.image;
        menuItem.appendChild(menuItemImage);

        const menuItemName = document.createElement("h3");
        menuItemName.textContent = item.name;
        menuItem.appendChild(menuItemName);

        const menuItemDesc = document.createElement("p");
        menuItemDesc.textContent = item.description;
        menuItem.appendChild(menuItemDesc);

        const menuItemPrice = document.createElement("p");
        menuItemPrice.classList.add("price");
        menuItemPrice.textContent = item.price;
        menuItem.appendChild(menuItemPrice);

        featuredItemsContainer.appendChild(menuItem);
    });

    const aboutText = document.createElement("p");
    aboutText.classList.add("about-us")
    aboutText.innerHTML =
        "<span>ABOUT US</span><br><br>" +
        "Whether you are looking for delictable pastries," +
        " scrumptous sandwiches, or a nice, relaxing game of chess," +
        " Chess Cafe beckons!"
    ;
    featuredItemsContainer.appendChild(aboutText);

    const image = document.createElement("img");
    image.classList.add("about-image");
    image.src = aboutImage;
    featuredItemsContainer.appendChild(image);

    container.appendChild(featuredItemsContainer);
}