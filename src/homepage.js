import heroImage from "./images/restaurant-background.png"
import croissantImage from "./images/croissant.svg";
import friedLiverImage from "./images/fried-liver.svg";
import ruyLatteImage from "./images/ruy-latte.svg";
import aboutImage from "./images/about.svg";
import gitIcon from "./images/git-icon.svg";
import gmailIcon from "./images/gmail-icon.svg";
import linkedInIcon from "./images/linked-in-icon.svg";

const HERO_TEXT = "hero-text";
const MENU_ITEM = "featured-menu-item";
const FOOTER_TEXT = "footer-text";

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
    addAboutUs(container);
    addFooter(container);
}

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

function addFeaturedItems(container) {
    const featuredItemsContainer = document.createElement("div");
    featuredItemsContainer.classList.add("featured-items");

    const featuredHeading = document.createElement("h2");
    featuredHeading.textContent = "FEATURED ITEMS";
    featuredItemsContainer.appendChild(featuredHeading);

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
    container.appendChild(featuredItemsContainer);
}

function addAboutUs(container) {
    const aboutContainer = document.createElement("div");
    aboutContainer.classList.add("about-us");
    
    const aboutText = document.createElement("p");
    aboutText.textContent =
        "Best coffee spot in the city. " +
        "Whether you are looking for delictable pastries," +
        " scrumptous sandwiches, or a nice, relaxing game of chess," +
        " Chess Cafe beckons!"
    ;
    aboutContainer.appendChild(aboutText);

    const image = document.createElement("img");
    image.src = aboutImage;
    aboutContainer.appendChild(image);

    container.appendChild(aboutContainer);
}

function addFooter(container) {
    const footer = document.createElement("div");
    footer.classList.add("footer");

    const addressH3 = document.createElement("h3");
    addressH3.textContent = "Address";
    addressH3.classList.add(FOOTER_TEXT);
    footer.appendChild(addressH3);

    const addressP = document.createElement("p");
    addressP.textContent = "D4 Checkmate Lane, Jobava, London";
    addressP.classList.add(FOOTER_TEXT);
    footer.appendChild(addressP);

    const hoursH3 = document.createElement("h3");
    hoursH3.textContent = "Open Hours";
    hoursH3.classList.add(FOOTER_TEXT);
    footer.appendChild(hoursH3);

    const hoursP = document.createElement("p");
    hoursP.textContent = "8:00 AM - 10:00 PM";
    hoursP.classList.add(FOOTER_TEXT);
    footer.appendChild(hoursP);

    const contactIcons = document.createElement("div");

    const git = document.createElement("a");
    git.href = "https://github.com/DivineMatongo";
    git.style.backgroundImage = `url(${gitIcon})`;

    const gmail = document.createElement("a");
    gmail.href = "mailto:dstanley3247@gmail.com";
    gmail.style.backgroundImage = `url(${gmailIcon})`;
    
    const linkedIn = document.createElement("a");
    linkedIn.href = "https://www.linkedin.com/in/divine-matongo-344855311";
    gmail.style.backgroundImage = `url(${linkedInIcon})`;

    git.target = gmail.target = linkedIn.target = "_blank";
    git.rel = gmail.rel = linkedIn.rel = "noreferrer";

    contactIcons.append(gmail, git, linkedIn);
    footer.appendChild(contactIcons);
    container.appendChild(footer);
}