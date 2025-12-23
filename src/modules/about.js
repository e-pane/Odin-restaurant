import clearContent from "../utils/clearContent.js";
import aboutUsImage from "../images/about-us.png";

export default function loadAbout() {    
    clearContent();
    
    const content = document.getElementById("content");
    const homeH1 = document.createElement("h1");
    homeH1.classList.add("h1");
    homeH1.textContent = "About our restaurant";
    content.appendChild(homeH1);
    console.log(homeH1);

    const aboutUsImg = document.createElement("img");
    aboutUsImg.classList.add("img");
    aboutUsImg.src = aboutUsImage;
    aboutUsImg.alt = "about-us image";

    content.appendChild(homeH1);
    content.appendChild(aboutUsImg);
}
