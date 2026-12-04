import { defineStore } from "pinia";
import {
  BaseBeverageType,
  CreamerType,
  SyrupType,
  BeverageType,
} from "../types/beverage";
import tempretures from "../data/tempretures.json";
import db from "../firebase.ts";
import {
  collection,
  getDocs,
  setDoc,
  doc,
  QuerySnapshot,
  QueryDocumentSnapshot,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import type { User } from "firebase/auth";

let unsubscribe: (() => void) | null = null;

export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    temps: tempretures,
    currentTemp: tempretures[0],
    bases: [] as BaseBeverageType[],
    currentBase: null as BaseBeverageType | null,
    syrups: [] as SyrupType[],
    currentSyrup: null as SyrupType | null,
    creamers: [] as CreamerType[],
    currentCreamer: null as CreamerType | null,
    beverages: [] as BeverageType[],
    currentBeverage: null as BeverageType | null,
    currentName: "",
    user: null as User | null,
  }),

  actions: {
    async init() {
      const basesSnapshot = await getDocs(collection(db, "bases"));
      this.bases = basesSnapshot.docs.map(
        (d) => ({ ...d.data(), id: d.id }) as BaseBeverageType
      );

      const creamersSnapshot = await getDocs(collection(db, "creamers"));
      this.creamers = creamersSnapshot.docs.map(
        (d) => ({ ...d.data(), id: d.id }) as CreamerType
      );

      const syrupsSnapshot = await getDocs(collection(db, "syrups"));
      this.syrups = syrupsSnapshot.docs.map(
        (d) => ({ ...d.data(), id: d.id }) as SyrupType
      );

      this.currentBase = this.bases[0];
      this.currentCreamer = this.creamers[0];
      this.currentSyrup = this.syrups[0];
    },

    setUser(user: User | null) {
      this.user = user;

      if (unsubscribe) {
        unsubscribe();
        unsubscribe = null;
      }

      if (!user) {
        this.beverages = [];
        this.currentBeverage = null;
        return;
      }

      const myBeverages = query(
        collection(db, "beverages"),
        where("uid", "==", user.uid)
      );
      unsubscribe = onSnapshot(myBeverages, (snapshot: QuerySnapshot) => {
        this.beverages = snapshot.docs.map(
          (d: QueryDocumentSnapshot) => d.data() as BeverageType
        );
        const selectedId = this.currentBeverage?.id;
        this.currentBeverage =
          this.beverages.find((b) => b.id === selectedId) ?? null;
      });
    },

    async makeBeverage() {
      if (!this.user) {
        return "No user logged in, please sign in first.";
      }

      if (
        this.currentName.trim() === "" ||
        !this.currentBase ||
        !this.currentCreamer ||
        !this.currentSyrup
      ) {
        return "Please complete all beverage options and the name before making a beverage.";
      }

      const id = `${this.user.uid}-${Date.now()}`;

      const newBeverage: BeverageType = {
        id: id,
        name: this.currentName.trim(),
        temp: this.currentTemp,
        base: this.currentBase,
        syrup: this.currentSyrup,
        creamer: this.currentCreamer,
        uid: this.user.uid,
      };

      this.beverages.push(newBeverage);
      this.currentBeverage = newBeverage;
      this.currentName = "";

      try {
        await setDoc(doc(db, "beverages", id), newBeverage);
        return `Beverage ${newBeverage.name} made successfully!`;
      } catch (error) {
        return `Could not save beverage: ${(error as Error).message}`;
      }
    },

    // change the mug to show the beverage that was clicked
    showBeverage() {
      if (this.currentBeverage === null) {
        return;
      }
      this.currentTemp = this.currentBeverage.temp;
      this.currentBase = this.currentBeverage.base;
      this.currentSyrup = this.currentBeverage.syrup;
      this.currentCreamer = this.currentBeverage.creamer;
    },
  },
});
