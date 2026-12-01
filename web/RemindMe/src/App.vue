<script setup>
//import Tasks from "./component/Tasks.vue";
//import Home from ""
import Spotify from "./component/Spotify.vue";
import { BApp } from "bootstrap-vue-next";
import { ref, onMounted } from "vue";
import {useRoute} from "vue-router"
import {useRouter} from "vue-router"
import { coins, loadCoins } from "./api/coins.js";

const route = useRoute();
const router = useRouter();
const uid = sessionStorage.getItem("userInfo");

onMounted(() => {
  if (uid) loadCoins(uid);
});

const signOut = async() => {
  sessionStorage.removeItem("userInfo")
  await router.push('/')
}

</script>

<template>
  <BApp id="app">
    <div>
      <!--<b-navbar v-if= "route.meta.showNavBar != false" type="light" variant="light" class = "header"> -->

      <b-navbar v-if= "route.meta.showNavBar != false" class = "header">
        <b-navbar-nav v-b-color-mode="'dark'" variant="primary">
          <div>
            <!-- As a link -->
            <b-navbar type="dark">
              <b-navbar-brand to="/Home">Home</b-navbar-brand> 
              <b-navbar-brand to="/Task">Task</b-navbar-brand>
              <b-navbar-brand to="/Habit">Habit</b-navbar-brand> 
              <b-navbar-brand to="/TimerSession">Timer</b-navbar-brand> 
              <b-navbar-brand to="/Spotify">Spotify</b-navbar-brand>
              <b-navbar-brand to="/Games">Games</b-navbar-brand> 
              <b-navbar-brand to="/Coins">Coins</b-navbar-brand>
            </b-navbar>
          </div>
          
  <!-- Navbar dropdowns -->
          <b-navbar-nav class="ms-auto" placement="end" right>
            <b-nav-item-dropdown text="User" type="dark" toggle-class="text-white">
              <b-dropdown-item href="#">Account</b-dropdown-item>
              <b-dropdown-item href="#">Settings</b-dropdown-item>
              <b-dropdown-item-button @click="signOut">Sign Out</b-dropdown-item-button>
            </b-nav-item-dropdown>
          </b-navbar-nav>

        </b-navbar-nav>
      </b-navbar>
    </div>

    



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
.b-nav-item{
  color: white;
}

nav {
  padding: 20px;
}

nav a {
  margin-right: 10px;
  text-decoration: none;
  font-weight: bold;
}

.header{
    background-color:#031926;
    color:#006747;
    &.dark{
        background-color: #006747;
    }
}

.coin-badge {
  float: right;
  background: #77ACA2;
  color: #fff;
  padding: 4px 12px;
  border-radius: 999px;
  font-weight: bold;
  font-size: 0.95rem;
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
