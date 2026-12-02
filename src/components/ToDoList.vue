<template>
  Hello world
  <CreateTask
      @add-task="taskStore.addTask"
      @close-create-task="closeCreateTaskPopup"
      v-if="showCreatePopUp"
  ></CreateTask>

  <SortTask
      :prioritySort="taskStore.prioritySort"
      @update:priority-sort="taskStore.prioritySort = $event"
      @change-sort="taskStore.changeSort"
  ></SortTask>


  <AllTasks
      :groupedTasks="taskStore.groupedTasks"
      @show-create-popup="openCreatePopup"
  ></AllTasks>
</template>

<script setup lang="ts">
import { ref, onMounted,watch } from "vue";
import CreateTask from "@/components/tasks/partials/CreateTask.vue";
import SortTask from "@/components/tasks/partials/SortTask.vue";
import AllTasks from "@/components/tasks/partials/AllTasks.vue";
import { useTaskStore } from "@/store/useTaskStore";


const taskStore = useTaskStore();
const showCreatePopup = ref(false);


onMounted(() => {
  taskStore.loadAllTasks();
});

watch (
    () => taskStore.tasks,
    ()=>{
      taskStore.saveTasks();

    },
    {deep:true}
)

function openCreatePopup (){
  showCreatePopup.value=true
}
</script>