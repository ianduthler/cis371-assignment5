<template>
  <div>
    <div>
      <template v-if="beverageStore.user">
        <span>
          Signed in as
          {{ beverageStore.user.displayName || beverageStore.user.email }}
        </span>
        <button @click="logOut">Sign out</button>
      </template>
      <button v-else @click="withGoogle">Sign in with Google</button>
    </div>
    <p v-if="message">{{ message }}</p>

    <Beverage :isIced="beverageStore.currentTemp === 'Cold'" />
    <ul>
      <li>
        <template v-for="temp in beverageStore.temps" :key="temp">
          <label>
            <input
              type="radio"
              name="temperature"
              :id="`r${temp}`"
              :value="temp"
              v-model="beverageStore.currentTemp"
            />
            {{ temp }}
          </label>
        </template>
      </li>
    </ul>
    <ul>
      <li>
        <template v-for="b in beverageStore.bases" :key="b.id">
          <label>
            <input
              type="radio"
              name="bases"
              :id="`r${b.id}`"
              :value="b"
              v-model="beverageStore.currentBase"
            />
            {{ b.name }}
          </label>
        </template>
      </li>
    </ul>
    <ul>
      <li>
        <template v-for="s in beverageStore.syrups" :key="s.id">
          <label>
            <input
              type="radio"
              name="syrups"
              :id="`r${s.id}`"
              :value="s"
              v-model="beverageStore.currentSyrup"
            />
            {{ s.name }}
          </label>
        </template>
      </li>
    </ul>
    <ul>
      <li>
        <template v-for="c in beverageStore.creamers" :key="c.id">
          <label>
            <input
              type="radio"
              name="creamers"
              :id="`r${c.id}`"
              :value="c"
              v-model="beverageStore.currentCreamer"
            />
            {{ c.name }}
          </label>
        </template>
      </li>
    </ul>
    <label>
      Name
      <input
        type="text"
        placeholder="Beverage Name"
        v-model="beverageStore.currentName"
      />
    </label>
    <button :disabled="!beverageStore.user" @click="handleMakeBeverage">
      🍺 Make Beverage
    </button>
  </div>
  <div
    v-if="beverageStore.user"
    id="beverage-container"
    style="margin-top: 20px"
  >
    <!-- list of saved beverages -->
    <template v-for="bev in beverageStore.beverages" :key="bev.id">
      <label>
        <input
          type="radio"
          name="savedBeverage"
          :id="`r${bev.id}`"
          :value="bev"
          v-model="beverageStore.currentBeverage"
          @change="beverageStore.showBeverage()"
        />
        {{ bev.name }}
      </label>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "./firebase";
import Beverage from "./components/Beverage.vue";
import { useBeverageStore } from "./stores/beverageStore";

const beverageStore = useBeverageStore();

const message = ref("");

onAuthStateChanged(auth, (user) => {
  beverageStore.setUser(user);
});

async function withGoogle() {
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    message.value = "Signed in successfully!";
  } catch (error) {
    message.value = `Sign-in failed: ${(error as Error).message}`;
  }
}

async function logOut() {
  await signOut(auth);
  message.value = "Signed out.";
}

async function handleMakeBeverage() {
  message.value = await beverageStore.makeBeverage();
}
</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}
ul {
  list-style: none;
}
</style>
