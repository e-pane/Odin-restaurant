import "./styles.css";
import LoadHome from "./modules/home.js";
import LoadAbout from "./modules/about.js";
import LoadMenu from "./modules/menu.js";

LoadHome();

document.querySelector(".home").addEventListener("click", LoadHome);
document.querySelector(".about").addEventListener("click", LoadAbout);
document.querySelector(".menu").addEventListener("click", LoadMenu);
