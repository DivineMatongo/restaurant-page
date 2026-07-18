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
        addItems(container);
}

function addItems(container) {
    menuItems.forEach((item) => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("menu-item");

        const itemImage = document.createElement("img");
        itemImage.classList.add("menu-item-image");
        itemImage.src = item.image;
        itemDiv.appendChild(itemImage);

        const description = document.createElement("p");
        description.classList.add("menu-item-desc");
        description.textContent = item.desc;
        itemDiv.appendChild(description);

        const price = document.createElement("p");
        price.classList.add("menu-item-price");
        price.textContent = item.price;
        itemDiv.appendChild(price);

        container.appendChild(itemDiv);
    });
}