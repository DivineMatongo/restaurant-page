import bannerImage from "./images/full-menu/top-banner.png";
import croissants from "./images/full-menu/croissants.jpeg";
import friedLiver from "./images/full-menu/fried-liver-sandwich.jpeg"
import ruyLatte from "./images/full-menu/ruy-latte.jpg";
import stockfish from "./images/full-menu/stockfish.jpg";
import carrotKann from "./images/full-menu/carrot-kann.jpg";
import endgame from "./images/full-menu/cappablanca.jpg";

const menuItems = [
    {
        image: croissants,
        name: "EN CROISSANTS",
        desc: "Flaky, golden, and layered to perfection. " +
                "Make these buttery croissants your opening move to " +
                "guarantee a delicious checkmate to your cravings.",
        price: "$4.50",
    },
    {
        image: friedLiver,
        name: "FRIED LIVER SANDWICH",
        desc: "A bold gambit for the culinary grandmaster. " +
                "This rich, perfectly fried liver sandwich is a strategic " +
                "masterpiece of savory flavor that captures your appetite.",
        price: "$11.99",
    },
    {
        image: ruyLatte,
        name: "RUY LATTE",
        desc: "Inspired by the classic chess opening, our Ruy Latte blends " +
                "bold espresso and velvety steamed milk. The ultimate " +
                "strategic start for any grandmaster's morning.",
        price: "$3.50",
    },
    { 
        image: stockfish,
        name: "STOCKFISH AND CHIPS",
        desc: "An unbeatable engine of flavor. This crispy, golden-battered " +
                "fish with perfectly seasoned chips on the side is a deeply " +
                "calculated masterpiece that will leave your tastebuds in zugswang!",
        price: "$19.99",
    },
    {
        image: carrotKann,
        name: "CARROT-KANN CAKE",
        desc: "The ultimate defense against any sweet tooth. This solid " +
                "carrot cake features rich cream cheese frosting, making it " +
                "an unbreakable refutation to that clawing hunger.",
        price: "$12.00",
    },
    {
        image: endgame,
        name: "ENDGAME DESSERT",
        desc: "Comfortably cap off a perfect meal like Cappabalanca with the " +
                "Endgame Delight, a lush bowl of caramel, bananas, and " +
                "velvety cream.",
        price: "$24.99",
    }
];

export default function createMenu() {
        const container = document.querySelector("#content");
        addBanner(container);
        addItems(container);
}

/**
 * Appends a banner image to an element
 * @param {HTMLElement} container Display area to append Banner to  
 */
function addBanner(container) {
    const banner = document.createElement("div");
    banner.classList.add("menu-banner");

    const image = document.createElement("img");
    image.src = bannerImage;
    banner.appendChild(image);

    container.appendChild(banner);
}

/**
 * Goes through menuItems array and adds menu items to a provided display element
 * @param {HTMLElement} container Element to add menu items to
 */
function addItems(container) {
    menuItems.forEach((item) => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("menu-item");

        const itemImage = document.createElement("img");
        itemImage.classList.add("menu-item-image");
        itemImage.src = item.image;
        itemDiv.appendChild(itemImage);

        const itemName = document.createElement("h3");
        itemName.classList.add("menu-item-name");
        itemName.textContent = item.name;
        itemDiv.appendChild(itemName);

        const price = document.createElement("p");
        price.classList.add("menu-item-price");
        price.textContent = item.price;
        itemDiv.appendChild(price);

        const description = document.createElement("p");
        description.classList.add("menu-item-desc");
        description.textContent = item.desc;
        itemDiv.appendChild(description);

        container.appendChild(itemDiv);
    });
}