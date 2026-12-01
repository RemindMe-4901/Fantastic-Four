import { ref } from "vue";
import { doc, getDoc, setDoc, increment, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase.js";

export const COIN_REWARDS = {
  task: 5,
  habit: 1,
  timer: 10,
};

export const coins = ref(0);

function userRef(uid) {
  return doc(db, "users", uid);
}

export async function getCoins(uid) {
  if (!uid) return 0;
  const snap = await getDoc(userRef(uid));
  return snap.exists() ? snap.data().coins || 0 : 0;
}

export async function loadCoins(uid) {
  coins.value = await getCoins(uid);
  return coins.value;
}

export async function awardCoins(uid, amount, reason = "") {
  if (!uid || !amount) return 0;
  const ref = userRef(uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, {
      coins: amount,
      createdAt: serverTimestamp(),
    });
  } else {
    await setDoc(ref, { coins: increment(amount) }, { merge: true });
  }

  return loadCoins(uid);
}