<template>
  <MainComponents name="Toma"></MainComponents>
  <LoginComponent></LoginComponent>
  <Suspense>
    <UserComponent></UserComponent>
  </Suspense>
</template>

<script setup lang="ts">
// import ToDoList from "@/components/tasks/ToDoList.vue";
import MainComponents from "@/components/MainComponents.vue";
import LoginComponent from "@/components/LoginComponent.vue";
import UserComponent from "@/components/UserComponent.vue";
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>