<template>
  <div>User komponenta učitana</div>
</template>

<script setup lang="ts">

import axios from 'axios';

const response=await axios.get("https://dummyjson.com/users/1");
console.log(response);


</script>