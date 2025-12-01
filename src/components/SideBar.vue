<template>
  <aside class="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark gap-2" style="width: 250px; min-height: 100vh;">
    <button @click="goToDashboard"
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
          <button @click="goToSprint" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-clock-history me-2"></i> Sprint
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTask" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-kanban me-2"></i> Tasks
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToTeams" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-people-fill me-2"></i> Teams
          </button>
        </a>
      </li>
      <li>
        <a href="#" class="d-flex nav-link text-white">
          <button @click="goToInbox" class="bg-transparent text-light p-0 border-0">
            <i class="bi bi-envelope me-2"></i> Inbox <span class="badge text-bg-secondary">{{ totalNotification ?
              totalNotification : props.countInbox
              }}</span>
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
        <li>
          <a class="dropdown-item" href="#">
            <button @click="goToSettings" class="bg-transparent text-light p-0 border-0">
              Settings
            </button>
          </a>
        </li>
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
// import api from '@/plugins/api';
import router from '@/router';
import { useAuthStore } from '@/stores/auth';
import { onMounted, ref, defineProps } from 'vue';

onMounted(() => {
  // fetchNotification();
})

const props = defineProps<{
  countInbox: number;
}>();
const authStore = useAuthStore();
let totalNotification = ref(0);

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

const goToSprint = () => {
  router.push('/sprint/index');
}

const goToProjects = () => {
  router.push('/projects/index');
}

const goToTeams = () => {
  router.push('/teams/index');
}

const goToInbox = () => {
  router.push('/inbox/index');
}

const goToSettings = () => {
  router.push('/settings/index');
}

/* const fetchNotification = async () => {
  let employeeId = authStore.getId();

  await api.get(`/notifications/getNotification/${employeeId}`, {

  })
    .then(response => {
      let res = response.data;
      totalNotification.value = res.totalNotifications;
    })
    .catch(error => {
      console.error(error)
    })
} */
</script>