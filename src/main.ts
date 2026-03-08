import "@/assets/style/style.scss";

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);

app.use(router);

app.mount("#app");

const buttonMenu = document.querySelector(".mobile-nav__header-button");
const mobileNav = document.querySelector(".mobile-nav");

buttonMenu.addEventListener("click", buttonMenuClicked);

function buttonMenuClicked() {
  mobileNav.classList.toggle("opened");
  document.querySelector("html")?.classList.toggle("hidden");
}
