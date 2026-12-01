<template>
  <div class="h-screen overflow-hidden flex flex-row bg-[#F7F8FC] text-[#191B23]">
    <SideBar />

    <div class="flex-1 min-w-0 h-full overflow-y-auto p-6">
      <div class="container mx-auto max-w-4xl flex flex-col gap-4">
        <!-- Standardized Compact Header -->
        <div class="flex flex-wrap justify-between items-center gap-3 pb-3 border-b border-[#D5D8E4]">
          <div>
            <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">Profile</h5>
            <p class="text-xs text-[#434655] mt-0.5 mb-0">
              Your personal identity, squad membership, and sprint activity.
            </p>
          </div>

          <div class="flex items-center gap-2">
            <span v-if="savedMessage" class="text-xs font-medium text-[#15803D] bg-[#DCFCE7] px-2.5 py-1 rounded-full">
              {{ savedMessage }}
            </span>
            <button type="button" @click="saveProfile"
              class="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors">
              <span class="material-symbols-outlined text-[15px]" aria-hidden="true">check</span>
              <span>Save profile</span>
            </button>
          </div>
        </div>

        <!-- Compact Identity Banner Card -->
        <section aria-label="Profile overview"
          class="bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <span
              class="w-12 h-12 rounded-full bg-[#2563EB] text-[#EEEFFF] flex items-center justify-center text-base font-semibold shrink-0">
              {{ initials }}
            </span>
            <div class="flex flex-col gap-0.5">
              <div class="flex flex-wrap items-center gap-1.5">
                <h6 class="text-sm font-semibold text-[#191B23] m-0">{{ profile.name }}</h6>
                <span class="font-mono text-[11px] px-1.5 py-0.5 rounded bg-[#EDEDF9] text-[#434655]">
                  {{ profile.handle }}
                </span>
                <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#DBE1FF] text-[#182D63]">
                  {{ profile.role }}
                </span>
              </div>
              <p class="text-xs text-[#434655] m-0">
                {{ profile.email }} · {{ shortTimezone }}
              </p>
            </div>
          </div>

          <button type="button"
            class="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors">
            <span class="material-symbols-outlined text-[15px]" aria-hidden="true">photo_camera</span>
            <span>Change avatar</span>
          </button>
        </section>

        <!-- Two-Column Profile Details & Right Rail -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          <!-- Personal Details Form -->
          <section aria-label="Personal details"
            class="lg:col-span-2 bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col gap-3">
            <div class="pb-2.5 border-b border-[#D5D8E4]">
              <h2 class="text-sm font-semibold text-[#191B23] m-0">Personal Details</h2>
              <p class="text-xs text-[#434655] mt-0.5 mb-0">
                Shown on task cards, sprint comments, and team rosters.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="flex flex-col gap-1">
                <label for="profile-name" class="text-xs font-medium text-[#191B23]">Full Name</label>
                <input id="profile-name" v-model="profile.name" type="text"
                  class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] focus:outline-none focus:border-[#004AC6]" />
              </div>

              <div class="flex flex-col gap-1">
                <label for="profile-handle" class="text-xs font-medium text-[#191B23]">Handle</label>
                <input id="profile-handle" v-model="profile.handle" type="text"
                  class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] font-mono text-xs text-[#191B23] focus:outline-none focus:border-[#004AC6]" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="flex flex-col gap-1">
                <label for="profile-email" class="text-xs font-medium text-[#191B23]">Work Email</label>
                <input id="profile-email" v-model="profile.email" type="email"
                  class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] focus:outline-none focus:border-[#004AC6]" />
              </div>

              <div class="flex flex-col gap-1">
                <label for="profile-role" class="text-xs font-medium text-[#191B23]">Position</label>
                <input id="profile-role" v-model="profile.role" type="text"
                  class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] focus:outline-none focus:border-[#004AC6]" />
              </div>
            </div>

            <div class="flex flex-col gap-1">
              <label for="profile-bio" class="text-xs font-medium text-[#191B23]">Bio</label>
              <textarea id="profile-bio" v-model="profile.bio" rows="3"
                class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] focus:outline-none focus:border-[#004AC6]"></textarea>
            </div>

            <div class="flex flex-col gap-1">
              <label for="profile-timezone" class="text-xs font-medium text-[#191B23]">Timezone</label>
              <select id="profile-timezone" v-model="profile.timezone"
                class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] focus:outline-none focus:border-[#004AC6]">
                <option value="Asia/Manila (PHT · UTC+8)">Asia/Manila (PHT · UTC+8)</option>
                <option value="America/Los_Angeles (PST · UTC-8)">America/Los_Angeles (PST · UTC-8)</option>
                <option value="America/New_York (EST · UTC-5)">America/New_York (EST · UTC-5)</option>
              </select>
            </div>
          </section>

          <!-- Right Rail: Squads & Sprint Activity -->
          <div class="flex flex-col gap-4">
            <section aria-label="Squad memberships"
              class="bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col gap-2.5">
              <h2 class="text-sm font-semibold text-[#191B23] m-0">Squads</h2>
              <div class="flex flex-col gap-2">
                <div v-for="squad in squads" :key="squad.name"
                  class="p-2.5 rounded bg-[#F3F3FE] border border-[#D5D8E4] flex items-center justify-between gap-2">
                  <div class="flex flex-col">
                    <span class="text-xs font-semibold text-[#191B23]">{{ squad.name }}</span>
                    <span class="text-[11px] text-[#434655]">{{ squad.members }} members</span>
                  </div>
                  <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#DBE1FF] text-[#182D63]">
                    {{ squad.role }}
                  </span>
                </div>
              </div>
            </section>

            <section aria-label="Sprint stats"
              class="bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col gap-2.5">
              <h2 class="text-sm font-semibold text-[#191B23] m-0">Sprint Activity</h2>
              <dl class="flex flex-col gap-1.5 m-0">
                <div class="flex items-center justify-between py-1.5 border-b border-[#D5D8E4]">
                  <dt class="text-xs text-[#434655] font-normal">Tasks completed</dt>
                  <dd class="font-mono text-xs font-medium text-[#191B23] tabular-nums m-0">18</dd>
                </div>
                <div class="flex items-center justify-between py-1.5 border-b border-[#D5D8E4]">
                  <dt class="text-xs text-[#434655] font-normal">Sprint 12 points</dt>
                  <dd class="font-mono text-xs font-medium text-[#191B23] tabular-nums m-0">21 pts</dd>
                </div>
                <div class="flex items-center justify-between py-1.5">
                  <dt class="text-xs text-[#434655] font-normal">Last active</dt>
                  <dd class="font-mono text-xs font-medium text-[#191B23] tabular-nums m-0">Today · 09:42</dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import SideBar from '@/components/SideBar.vue';
import { useAuthStore } from '@/stores/auth';
// import api from '@/plugins/api';

const authStore = useAuthStore();
const savedMessage = ref('');

const profile = ref({
  name: 'Alex Morgan',
  handle: '@alexm',
  email: 'alex@jirac.io',
  role: 'Engineering Lead',
  bio: 'Leading Core Platform and Growth & API squads. Focused on auth reliability, sprint velocity, and clean developer workflows.',
  timezone: 'Asia/Manila (PHT · UTC+8)',
});

const squads = ref([
  { name: 'Growth & API', members: 5, role: 'Lead' },
  { name: 'Core Platform', members: 7, role: 'Lead' },
]);

onMounted(() => {
  // Kung may user na naka-save sa Pinia authStore, i-load; kung wala, gamitin ang dummy data
  const currentUser = authStore.user;
  if (currentUser?.name) {
    profile.value.name = currentUser.name;
    profile.value.email = currentUser.email || profile.value.email;
    profile.value.handle = `@${currentUser.name.toLowerCase().replace(/\s+/g, '')}`;
  }
});

const initials = computed(() =>
  profile.value.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'AM'
);

const shortTimezone = computed(() => {
  if (profile.value.timezone.includes('Manila')) return 'Manila (PHT)';
  if (profile.value.timezone.includes('Los_Angeles')) return 'San Francisco (PST)';
  return 'New York (EST)';
});

const saveProfile = async () => {
  savedMessage.value = 'Profile saved';
  setTimeout(() => {
    savedMessage.value = '';
  }, 2500);

  /* await api.put(`/employee/update/${authStore.getId()}`, {
    name: profile.value.name,
    email: profile.value.email,
  }); */
};
</script>
