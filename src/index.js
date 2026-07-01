import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const homeBtn = document.getElementById("home-btn");
const menuBtn = document.getElementById("menu-btn");
const contactBtn = document.getElementById("contact-btn");

loadHome();

homeBtn.addEventListener("click", () => {
    content.textContent = "";
    loadHome();
});

menuBtn.addEventListener("click", () => {
    content.textContent = "";
    loadMenu();
});

contactBtn.addEventListener("click", () => {
    content.textContent = "";
    loadContact();
});