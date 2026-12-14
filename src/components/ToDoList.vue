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
import CreateTask from './tasks/partials/CreateTask.vue';
import SortTask from './tasks/partials/SortTask.vue';
import AllTasks from './tasks/partials/AllTasks.vue';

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

function addTask(newTask: Omit<TaskTypes, 'id'>) {
  taskStore.addTask(newTask);
}
</script>