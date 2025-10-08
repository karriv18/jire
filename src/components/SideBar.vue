<template>
  <aside class="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark gap-2" style="width: 250px; min-height: 100vh;">
    <button @click="goToTask"
      class="bg-transparent border-0  mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
      <span class="fs-4 fw-bold">Jirac.io</span>
    </button>
    <ul class="nav nav-pills flex-column mb-auto">
      <li class="nav-item">
        <a href="#" class="d-flex nav-link text-white" aria-current="page">
          <button @click="goToDashboard" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-columns me-2"></i> Dashboard</button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToProjects" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-card-checklist me-2"></i> Projects
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTeam" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-clock-history me-2"></i> Sprint
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTeam" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-kanban me-2"></i> Kanban
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTeam" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-people-fill me-2"></i> Teams
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTeam" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-clock-history me-2"></i> History
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTeam" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-envelope me-2"></i> Inbox
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTeam" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-gear me-2"></i> Settings
          </button>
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
  router.push('/teams');
}
const goToProjects = () => { 
  router.push('/projects/index');
}
</script>