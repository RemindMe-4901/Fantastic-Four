<script setup>
//import Tasks from "./component/Tasks.vue";
//import Home from ""
import Spotify from "./component/Spotify.vue";
import { BApp } from "bootstrap-vue-next";
import {useRoute} from "vue-router"

const route = useRoute();
</script>

<template>
  <BApp id="app">

  <!--<nav v-if="!$route.meta.hideNavBar" class = "navBar"> -->
  <nav v-if= "route.meta.showNavBar != false">
    <router-link to="/home">Home</router-link> | 
    <router-link to="/Task">Tasks</router-link> |
    <router-link to="/Habit">Habit</router-link> |
    <router-link to="/TimerSession">Timer</router-link> |
    <router-link to="/Spotify">Spotify</router-link>
  </nav>

  <!--   --> 
  <!--<Tasks /> <-- dont remember why I had this here to begin with, maybe need it??-->
  <router-view></router-view>
    <div
      v-if="route.meta.showNavBar !== false && route.path !== '/Spotify'"
      class="spotify-mini"
    >
      <Spotify compact />
    </div>
  </BApp>
</template>

<style>
nav {
  padding: 20px;
}
nav a {
  margin-right: 10px;
  text-decoration: none;
  font-weight: bold;
}

.spotify-mini {
  position: fixed;
  bottom: 16px;
  right: 16px;
  width: 320px;
  max-width: calc(100vw - 32px);
  z-index: 1000;
  background: #fef7e5;
  border: 1px solid #468189;
  border-radius: 12px;
  padding: 8px;
  box-shadow: 0 4px 12px rgba(3, 25, 38, 0.15);
}

@media (max-width: 480px) {
  .spotify-mini {
    width: calc(100vw - 24px);
    right: 12px;
    bottom: 12px;
  }
}
</style>
