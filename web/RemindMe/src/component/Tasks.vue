<script setup>

import { ref, onMounted, computed } from "vue";
import { addTask, getTasks, updateTask, deleteTask } from "../api/tasks.js";
import Spotify from "./Spotify.vue";
import { awardCoins, COIN_REWARDS } from "../api/coins.js";

const tasks = ref([]);
const newTask = ref("");
const selectedTaskId = ref(null);
const uid = sessionStorage.getItem("userInfo");
const activeTasks = computed(() =>
  tasks.value.filter(
    task => !task.completed && task.title && task.title.trim()
  )
);

const completedTasks = computed(() =>
  tasks.value.filter(
    task => task.completed && task.title && task.title.trim()
  )
);


async function loadTasks() {
  try {
    tasks.value = await getTasks();
  } catch (error) {
    console.error("Error loading tasks:", error);
  }
}

async function createTask() {
  if (!newTask.value.trim()) {
    alert("Please enter a task name.");
    return;
  }

  try {
    await addTask({
      title: newTask.value.trim(),
      completed: false
    });

    newTask.value = "";
    await loadTasks();
  } catch (error) {
    console.error("Error creating task:", error);
  }
}

async function markComplete(taskId) {
  try {
    await updateTask(taskId, {
      completed: true
    });

    selectedTaskId.value = null;
    await loadTasks();
  } catch (error) {
    console.error("Error updating task:", error);
  }
}

async function removeSelectedTask() {
  if (!selectedTaskId.value) {
    alert("Please select a task first.");
    return;
  }

  try {
    await deleteTask(selectedTaskId.value);
    selectedTaskId.value = null;
    await loadTasks();
  } catch (error) {
    console.error("Error deleting task:", error);
  }
}

function selectTask(taskId) {
  selectedTaskId.value =
    selectedTaskId.value === taskId ? null : taskId;
}

onMounted(() => {
  loadTasks();
});
</script>

<template>
<!--  <div>
    <h1>Tasks</h1>
<input
  v-model="newTask"
  type="text"
  placeholder="Enter task name"
/>

<button @click="createTask">
  Add Task
</button>
    <ul>
      <li v-for="task in tasks" :key="task.id">
        {{ task.title }} -
        {{ task.completed ? "Completed" : "Pending" }}

        <button @click="markComplete(task.id)">
          Complete -->
  <div class="task-page">

    <!-- HEADER -->
    <header class="task-header">
      <div class="hamburger">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <!--<div class="page-title">TASKS</div>-->

      <div class="profile-circle"></div>
    </header>

    <!-- MAIN AREA -->
    <main class="task-content">

      <!-- LEFT TASK LIST -->
      <section class="task-list-area">

        <div class="vertical-line"></div>

        <div class="task-lists">

          <!-- CURRENT TASKS -->
          <div
            v-for="task in activeTasks"
            :key="task.id"
            class="task-row active-task"
            :class="{ selected: selectedTaskId === task.id }"
            @click="selectTask(task.id)"
          >
            <span>{{ task.title }}</span>

            <button
              class="complete-small"
              @click.stop="markComplete(task.id)"
            >
              ✓
            </button>
          </div>

          <!-- COMPLETED TASKS -->
          <div class="completed-section">
            <div
              v-for="task in completedTasks"
              :key="task.id"
              class="task-row completed-task"
              :class="{ selected: selectedTaskId === task.id }"
              @click="selectTask(task.id)"
            >
              {{ task.title }}
            </div>
          </div>

        </div>
      </section>

      <!-- RIGHT CONTROLS -->
      <section class="task-controls">

        <form
          class="add-form"
          @submit.prevent="createTask"
        >
          <input
            v-model="newTask"
            class="task-input"
            type="text"
            placeholder="Task name"
          />

          <button
            class="action-button"
            type="submit"
          >
            Add task
          </button>
        </form>

        <button
          class="action-button remove-button"
          @click="removeSelectedTask"
        >
          Remove task
        </button>

      </section>

    </main>

  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.task-page {
  width: 100%;
  max-width: none;
  min-height: calc(100vh - 60px);
  margin: 0;
  border: 2px solid #468189;
  background: #FEF7E5;
  font-family: Arial, Helvetica, sans-serif;
}

/* HEADER */
/*
.task-header {
  height: 82px;
  background: #031926;
  display: flex;
  align-items: center;
  position: relative;
  padding: 0 16px;
}

.hamburger {
  width: 56px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.hamburger span {
  width: 54px;
  height: 13px;
  background: #FEF7E5;
  border: 2px solid #031926;
}

.page-title {
  color: #FEF7E5;
  font-size: 43px;
  font-weight: 400;
  margin-left: 20px;
}

.profile-circle {
  width: 72px;
  height: 72px;
  background: #FEF7E5;
  border: 2px solid #031926;
  border-radius: 50%;
  margin-left: auto;
}*/

/* CONTENT */

.task-content {
  display: flex;
  min-height: calc(100vh - 142px);
  padding: 15px 30px 25px 35px;
}

.task-list-area {
  position: relative;
  width: 55%;
  min-height: calc(100vh - 170px);
}

.vertical-line {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 2px;
  width: 8px;
  background: #9DBEBB;
}

.task-lists {
  height: 100%;
  margin-left: 22px;
  display: flex;
  flex-direction: column;
}

.task-row {
  width: 430px;
  min-height: 45px;
  margin-bottom: 5px;
  padding: 10px;
  font-size: 19px;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.active-task {
  background: #9DBEBB;
}

.active-task:hover {
  background: #77ACA2;
}

.selected {
  outline: 3px solid #468189;
}

.complete-small {
  margin-left: auto;
  border: none;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
}

.completed-section {
  position: absolute;
  left: 22px;
  bottom: 10px;
}

.completed-task {
  background: #77ACA2;
}

/* RIGHT SIDE */

.task-controls {
  width: 45%;
  padding-left: 40px;
}

.add-form {
  display: flex;
  flex-direction: column;
}

.task-input {
  width: 260px;
  height: 38px;
  padding: 8px 10px;
  font-size: 16px;
  margin-bottom: 8px;
  border: 1px solid #468189;
   background: #FEF7E5;
  color: #031926;
}

.action-button {
  width: 260px;
  height: 62px;
  font-size: 20px;
  background: #77ACA2;
  border: 1px solid #031926;
  cursor: pointer;
}

.action-button:hover {
  background: #468189;
}

.remove-button {
  margin-top: 16px;
}
</style>