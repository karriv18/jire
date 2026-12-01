<template>
  <!-- <aside class="w-60 shrink-0 min-h-screen bg-[#181B22] text-[#F0F2F8] border-r border-[#2A2E3B] flex flex-col justify-between p-4 sticky top-0"> -->
 <aside class="w-60 shrink-0 h-screen overflow-y-auto bg-[#181B22] text-[#F0F2F8] border-r border-[#2A2E3B] flex flex-col justify-between p-4">
    <div class="flex flex-col gap-6">
      <button @click="goToDashboard" type="button"
        class="flex items-center gap-2 px-2.5 py-1.5 rounded bg-transparent border-0 hover:bg-[#242834] transition-colors duration-100 text-left">
        <span class="w-7 h-7 rounded bg-[#2563EB] text-[#EEEFFF] flex items-center justify-center font-bold text-[15px]">J</span>
        <span class="text-[20px] font-semibold text-[#F0F2F8] tracking-tight">Jirac.io</span>
      </button>

      <nav aria-label="Main navigation" class="flex flex-col gap-1">
        <button type="button" @click="goToDashboard"
          :aria-current="isActive('/dashboard') ? 'page' : undefined"
          :class="getNavClass('/dashboard')">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">dashboard</span>
          <span>Dashboard</span>
        </button>

        <button type="button" @click="goToProjects"
          :aria-current="isActive('/projects') ? 'page' : undefined"
          :class="getNavClass('/projects')">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">folder_open</span>
          <span>Projects</span>
        </button>

        <button type="button" @click="goToSprint"
          :aria-current="isActive('/sprint') ? 'page' : undefined"
          :class="getNavClass('/sprint')">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">sprint</span>
          <span>Sprint</span>
        </button>

        <button type="button" @click="goToTask"
          :aria-current="isActive('/task') ? 'page' : undefined"
          :class="getNavClass('/task')">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">view_kanban</span>
          <span>Tasks</span>
        </button>

        <button type="button" @click="goToTeams"
          :aria-current="isActive('/teams') ? 'page' : undefined"
          :class="getNavClass('/teams')">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">group</span>
          <span>Teams</span>
        </button>

        <button type="button" @click="goToInbox"
          :aria-current="isActive('/inbox') ? 'page' : undefined"
          :class="[getNavClass('/inbox'), 'justify-between']">
          <span class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">inbox</span>
            <span>Inbox</span>
          </span>
          <span class="px-2 py-0.5 rounded-full bg-[#242834] text-[#F0F2F8] text-xs font-medium tabular-nums">
            {{ totalNotification ? totalNotification : props.countInbox }}
          </span>
        </button>
      </nav>
    </div>

    <!-- User Account Menu -->
    <div class="pt-4 border-t border-[#2A2E3B]">
      <div class="relative">
        <ul role="menu" id="menu-user" hidden
          class="mb-2 w-full rounded-xl bg-[#242834] border border-[#2A2E3B] py-1.5 shadow-xl list-none pl-0">
          <li role="menuitem" @click="goToSettings"
            class="px-3 py-2 hover:bg-[#2A3040] cursor-pointer flex items-center gap-2 text-[#F0F2F8]">
            <span class="material-symbols-outlined text-[15px] text-[#9498A8]" aria-hidden="true">settings</span>
            <span class="text-sm">Settings</span>
          </li>
          <li role="menuitem" @click="goToProfile"
            class="px-3 py-2 hover:bg-[#2A3040] cursor-pointer flex items-center gap-2 text-[#F0F2F8]">
            <span class="material-symbols-outlined text-[15px] text-[#9498A8]" aria-hidden="true">person</span>
            <span class="text-sm">Profile</span>
          </li>
          <li role="separator" class="my-1 border-t border-[#2A2E3B]"></li>
          <li role="menuitem" @click="logout"
            class="px-3 py-2 hover:bg-[#2A3040] cursor-pointer flex items-center gap-2 text-[#F0F2F8]">
            <span class="material-symbols-outlined text-[15px] text-[#9498A8]" aria-hidden="true">logout</span>
            <span class="text-sm">Sign out</span>
          </li>
        </ul>

        <button type="button" aria-haspopup="true" aria-expanded="false" aria-controls="menu-user"
          onclick="const m=document.getElementById('menu-user');const open=m.hasAttribute('hidden');m.toggleAttribute('hidden');this.setAttribute('aria-expanded',open);"
          class="w-full inline-flex items-center justify-between px-2.5 py-2 rounded border-0 bg-[#181B22] text-[#F0F2F8] hover:bg-[#242834] text-sm font-medium transition-colors duration-100">
          <span class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-full bg-[#2563EB] text-[#EEEFFF] flex items-center justify-center text-xs font-medium">U</span>
            <span>User</span>
          </span>
          <span class="material-symbols-outlined text-[15px] text-[#9498A8]" aria-hidden="true">unfold_more</span>
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
// import api from '@/plugins/api';
import router from '@/router';
import { useAuthStore } from '@/stores/auth';
import { onMounted, ref, defineProps } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const isActive = (pathPrefix: string) => {
  return route.path.startsWith(pathPrefix);
};

const getNavClass = (pathPrefix: string) => {
  const base = 'w-full flex items-center gap-2 px-3 py-2 rounded border-0 text-sm font-medium no-underline transition-colors duration-100 text-left';
  return isActive(pathPrefix)
    ? `${base} bg-[#2A3040] text-[#F0F2F8]`
    : `${base} bg-transparent text-[#9498A8] hover:bg-[#242834] hover:text-[#F0F2F8]`;
};

onMounted(() => {
  // fetchNotification();
})

const props = defineProps<{
  countInbox?: number;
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


const goToProfile = () => {
  router.push('/profile/index');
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