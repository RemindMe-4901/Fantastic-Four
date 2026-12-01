<script setup>
import { ref, onMounted } from "vue";
import { addTask, getTasks, updateTask, deleteTask } from "../api/tasks.js";
import Spotify from "./Spotify.vue";
import { awardCoins, COIN_REWARDS } from "../api/coins.js";

const tasks = ref([]);
const newTask = ref("");
const uid = sessionStorage.getItem("userInfo");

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
    await updateTask(taskId, { completed: true });
    await loadTasks();
  } catch (error) {
    console.error("Error updating task:", error);
  }
}

async function removeTask(taskId) {
  try {
    await deleteTask(taskId);
    await loadTasks();
  } catch (error) {
    console.error("Error deleting task:", error);
  }
}

onMounted(() => {
  loadTasks();
});
</script>

<template>
  <div>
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
          Complete
        </button>

        <button @click="removeTask(task.id)">
          Delete
        </button>
      </li>
    </ul>
  </div>
</template>
