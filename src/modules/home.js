import clearContent from "../utils/clearContent.js";
import homeImage from "../images/home.png";

export default function loadHome() {
    clearContent();
    
    const content = document.getElementById("content");

    const homeH1 = document.createElement("h1");
    homeH1.classList.add("h1");
    homeH1.textContent = "Welcome to the Restaurant";
    content.appendChild(homeH1);
    console.log(homeH1);

    const homeImg = document.createElement("img");
    homeImg.classList.add("img");
    homeImg.src = homeImage;
    homeImg.alt = "restaurant image";

    content.appendChild(homeH1);
    content.appendChild(homeImg);
}
