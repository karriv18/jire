<template>
  <aside class="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style="width: 200px; min-height: 100vh;">
    <button @click="goToTask"
      class="bg-transparent border-0 d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
      <span class="fs-4">Task Manager</span>
    </button>
    <hr />
    <ul class="nav nav-pills flex-column mb-auto">
      <li class="nav-item">
        <a href="#" class="d-flex nav-link text-white" aria-current="page">
          <button @click="goToDashboard" class="bg-transparent text-light p-0 border-0"><i
              class="bi bi-house-door-fill me-2"></i> Dashboard</button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTeam" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-list-task me-2"></i> Teams
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <i class="bi bi-clock-history me-2"></i> Sprint
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <i class="bi bi-check2-circle me-2"></i> Kanban
        </a>
      </li>
    </ul>
    <hr />
    <div class="dropdown">
      <a href="#" class="d-flex align-items-center text-white text-decoration-none dropdown-toggle" id="dropdownUser1"
        data-bs-toggle="dropdown" aria-expanded="false">
        <strong>User</strong>
      </a>
      <ul class="dropdown-menu dropdown-menu-dark text-small shadow" aria-labelledby="dropdownUser1">
        <li><a class="dropdown-item" href="#">Settings</a></li>
        <li><a class="dropdown-item" href="#">Profile</a></li>
        <li>
          <hr class="dropdown-divider" />
        </li>
        <li><button class="dropdown-item" @click="logout">Sign out</button></li>
      </ul>
    </div>
  </aside>
</template>
<script setup lang="ts">
import router from '@/router';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

const logout = () => {
  authStore.logout();
  router.push('/');
}

const goToDashboard = () => {
  router.push('/dashboard');
}
const goToTask = () => {
  router.push('/task');
}
const goToTeam = () => {
  router.push('/team');
}
</script>