<template>
  <div v-if="user" data-testid="user-info-div">
    <p  data-testid="user-info">User info:{{user.firstName}} {{user.lastName}}</p>
    <p  data-testid="user-address">Location:{{user.address.address}}</p>
  </div>

  <button data-testid="load-user-btn" @click="getUser">Load user</button>
</template>

<script setup lang="ts">

import axios from 'axios';
import {ref} from 'vue';

const user=ref<any>(null);



async function  getUser() {
  const response=await axios.get("https://dummyjson.com/users/1");
  user.value=response.data;
}


</script>