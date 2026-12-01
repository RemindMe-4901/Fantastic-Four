<script setup>
import { ref, onMounted } from "vue";
import {
  addTimerSession,
  getTimerSessions,
  updateTimerSession,
  deleteTimerSession
} from "../api/timerSessions.js";
import { awardCoins, COIN_REWARDS } from "../api/coins.js";

const sessions = ref([]);
const duration = ref("");
const remainingSeconds = ref(0);
const isRunning = ref(false);
const timerInterval = ref(null);
const uid = sessionStorage.getItem("userInfo");
async function loadSessions() {
  sessions.value = await getTimerSessions();
}
function startTimer() {
  if (!duration.value || Number(duration.value) <= 0) {
    alert("Please enter a valid duration.");
    return;
  }

  if (remainingSeconds.value === 0) {
    remainingSeconds.value = Number(duration.value) * 60;
  }

  isRunning.value = true;

  timerInterval.value = setInterval(() => {
    if (remainingSeconds.value > 0) {
      remainingSeconds.value--;
    } else {
      clearInterval(timerInterval.value);
      isRunning.value = false;
      alert("Timer complete!");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval.value);
  isRunning.value = false;
}

function resetTimer() {
  clearInterval(timerInterval.value);
  remainingSeconds.value = 0;
  isRunning.value = false;
}

async function createSession() {
  if (!duration.value) return;

  await addTimerSession({
    duration: Number(duration.value),
    completed: false
  });

  duration.value = "";
  await loadSessions();

  alert("Timer session added successfully!");
}

async function markComplete(sessionId) {
  await updateTimerSession(sessionId, {
    completed: true
  });

  await loadSessions();
}

async function removeSession(sessionId) {
  await deleteTimerSession(sessionId);
  await loadSessions();

  alert("Timer session removed successfully!");
}

onMounted(() => {
  loadSessions();
});
</script>

<template>
  <div class = "TimerSession-page">
    <h1>Timer Sessions</h1>

    <input
      v-model="duration"
      type="number"
      placeholder="Duration in minutes"
    />
    <div>
  <h2>
    {{ Math.floor(remainingSeconds / 60) }}:
    {{ String(remainingSeconds % 60).padStart(2, "0") }}
  </h2>

  <button @click="startTimer" :disabled="isRunning">
    Start
  </button>

  <button @click="pauseTimer">
    Pause
  </button>

  <button @click="resetTimer">
    Reset
  </button>
</div>

    <button @click="createSession">
      Add Session
    </button>

    <ul>
      <li v-for="session in sessions" :key="session.id">
        {{ session.duration }} minutes -
        {{ session.completed ? "Completed" : "Not Completed" }}

        <button @click="markComplete(session.id)">
          Complete
        </button>

        <button @click="removeSession(session.id)">
          Delete
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>

.cAccount-page {
    min-height: 100vh;
    background-color: #fef7e5;
    padding: 60px 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
}

</style>
