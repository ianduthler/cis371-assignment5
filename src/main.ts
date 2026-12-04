import { createApp } from "vue";
import "./styles/mug.scss";
import { createPinia } from "pinia";
import piniaPluginPersistedState from "pinia-plugin-persistedstate";
import App from "./App.vue";
import { useBeverageStore } from "./stores/beverageStore.ts";

const pinia = createPinia();
pinia.use(piniaPluginPersistedState);

const app = createApp(App).use(pinia);

// Load ingredients from firestore first and THEN shows the page
const beverageStore = useBeverageStore();
beverageStore.init().then( () => {
    app.mount("#app")
});
