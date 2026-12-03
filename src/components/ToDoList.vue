<template>
  <div>
    <CreateTask
        v-if="showCreatePopUp"
        @add-task="addTask"
        @close-create-task="closeCreateTaskPopUp"
    />

    <SortTask
        v-model:prioritySort="taskStore.prioritySort"
        @change-sort="changeSort"
    />

    <AllTasks
        :groupedTasks="taskStore.groupedTasks"
        @show-create-popup="openCreatePopup"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useTaskStore } from '@/store/useTaskStore';
import type { TaskTypes } from '@/Types/TaskTypes';
import CreateTask from './CreateTask.vue';
import SortTask from './SortTask.vue';
import AllTasks from './AllTasks.vue';

const taskStore = useTaskStore();
const showCreatePopUp = ref(false);

watch(
    () => taskStore.tasks,
    () => {
      taskStore.saveTasks();
    },
    { deep: true }
);

function openCreatePopup() {
  showCreatePopUp.value = true;
}

function closeCreateTaskPopUp() {
  showCreatePopUp.value = false;
}

function changeSort() {
  taskStore.changeSort();
}

function addTask(newTask: TaskTypes) {
  taskStore.addTask(newTask);
}
</script>