import bannerImage from "./images/full-menu/top-banner.png";
import croissants from "./images/full-menu/croissants.jpeg";

const menuItems = [
    {
        image: croissants,
        name: "En Croissants",
        desc: "Golden croissants with a delectable crunchy curst and a warm, delicate center",
        price: "$4.50",
    },
    {
        image: croissants,
        name: "En Croissants",
        desc: "Golden croissants with a delectable crunchy curst and a warm, delicate center",
        price: "$4.50",
    },
    {
        image: croissants,
        name: "En Croissants",
        desc: "Golden croissants with a delectable crunchy curst and a warm, delicate center",
        price: "$4.50",
    },
];

export default function createMenu() {
        const container = document.querySelector("#content");
        addBanner(container);
        addItems(container);
}

function addBanner(container) {
    const banner = document.createElement("div");
    banner.classList.add("menu-banner");

    const image = document.createElement("img");
    image.src = bannerImage;
    banner.appendChild(image);
    container.appendChild(banner);
}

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