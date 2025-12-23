import clearContent from "../utils/clearContent.js";
import menuImage from "../images/menu.png";
import menuData from "../menu.csv";
console.log(menuData);

export default function loadMenu() {
    clearContent();
    
    const content = document.getElementById("content");
    const homeH1 = document.createElement("h1");
    homeH1.classList.add("h1");
    homeH1.textContent = "Our Menu";
    content.appendChild(homeH1);

    const menuImg = document.createElement("img");
    menuImg.classList.add("img");
    menuImg.src = menuImage;
    menuImg.alt = "menu image";
    content.appendChild(menuImg);

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("price-div");

    const menuList = document.createElement("ul");

    menuData.slice(1).forEach(item => {
        const menuOption = document.createElement("li");
        menuOption.classList.add("menu-option");
        const spice = item[2].trim() ? ` (${item[2].trim()})` : "";
        menuOption.textContent = `${item[0].trim()} - ${item[1].trim()}${spice}. ${item[3].trim()}`;
        menuList.appendChild(menuOption);
    });

    menuContainer.appendChild(menuList);
    content.appendChild(menuContainer);
}
