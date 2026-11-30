<template>
  <div class="min-h-screen flex flex-row bg-[#F7F8FC] text-[#191B23]">
    <SideBar />

    <div class="flex-1 p-6">
      <div class="container mx-auto flex flex-col gap-4">
        <!-- Standardized Compact Header -->
        <div class="flex justify-between items-center pb-3 border-b border-[#D5D8E4]">
          <div>
            <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">Teams</h5>
            <p class="text-xs text-[#434655] mt-0.5 mb-0">
              Manage squads, roles, and workspace collaborators
            </p>
          </div>

          <button
            type="button"
            class="px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white hover:bg-[#2563EB] transition-colors"
            @click="showModal = true"
          >
            +
          </button>
        </div>

        <!-- Empty State (i-comment out ang teams.value = dummyTeams sa onMounted para makita ito) -->
        <div
          v-if="!listOfTeams.length"
          class="flex flex-col items-center justify-center py-12 px-4 bg-white border border-[#D5D8E4] rounded-xl text-center"
        >
          <div class="w-11 h-11 rounded-lg bg-[#DBE1FF] text-[#182D63] flex items-center justify-center mb-3">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">groups</span>
          </div>
          <p class="text-base font-semibold text-[#191B23] mb-1">No teams created yet</p>
          <p class="text-xs text-[#434655] max-w-xs mb-4">
            Group engineers, designers, and product leads into squads so you can assign sprints and track ownership cleanly.
          </p>
          <div class="flex items-center gap-2">
            <button
              type="button"
              @click="showModal = true"
              class="inline-flex items-center gap-1 px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors"
            >
              <span class="material-symbols-outlined text-[15px]" aria-hidden="true">add</span>
              <span>Create team</span>
            </button>
            <button
              type="button"
              @click="copyInviteLink"
              class="px-3 py-1.5 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors"
            >
              Copy invite link
            </button>
          </div>
        </div>

        <!-- Teams Content -->
        <template v-if="listOfTeams.length > 0">
          <!-- Compact Squads Row -->
          <section aria-label="Squads" class="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
            <article
              v-for="team in listOfTeams"
              :key="team.id"
              role="button"
              tabindex="0"
              @click="team.id && team.name && goToUserTeams(team.id, team.name)"
              @keydown.enter="team.id && team.name && goToUserTeams(team.id, team.name)"
              class="h-full bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col justify-between gap-1.5 cursor-pointer hover:border-[#004AC6] transition-colors duration-100"
            >
              <header class="flex items-center justify-between gap-2">
                <h6 class="text-[15px] leading-5 font-semibold text-[#191B23] m-0">{{ team.name }}</h6>
                <span class="text-[11px] font-medium text-[#737686] tabular-nums">
                  {{ team.memberCount ?? 0 }} members
                </span>
              </header>
              <p class="text-xs leading-relaxed text-[#434655] m-0">{{ team.description }}</p>
            </article>
          </section>

          <!-- Compact Member Directory -->
          <section
            aria-label="Team members"
            class="bg-white border border-[#D5D8E4] rounded-lg overflow-hidden"
          >
            <header class="px-4 py-3 border-b border-[#D5D8E4] flex items-center justify-between">
              <h2 class="text-sm font-semibold text-[#191B23] m-0">Members</h2>
              <span class="text-xs font-medium text-[#737686] tabular-nums">
                {{ members.length }} shown of 18
              </span>
            </header>

            <div class="divide-y divide-[#D5D8E4]">
              <div
                v-for="member in members"
                :key="member.initials"
                class="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 hover:bg-[#F3F3FE] transition-colors duration-100"
              >
                <div class="flex items-center gap-3">
                  <span
                    :class="avatarColorClass(member.initials)"
                    class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium shrink-0"
                  >
                    {{ member.initials }}
                  </span>
                  <div>
                    <p class="text-sm font-medium text-[#191B23] m-0 leading-tight">{{ member.name }}</p>
                    <p class="text-xs text-[#434655] m-0">{{ member.role }}</p>
                  </div>
                </div>

                <div class="flex items-center gap-3">
                  <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EDEDF9] text-[#434655]">
                    {{ member.squad }}
                  </span>
                  <span class="text-xs text-[#434655] tabular-nums">
                    {{ member.activeTasks }} active tasks
                  </span>
                  <span
                    :class="member.status === 'Active' ? 'bg-[#DCFCE7] text-[#14532D]' : 'bg-[#FEF3C7] text-[#78350F]'"
                    class="text-[11px] font-medium px-2 py-0.5 rounded-full leading-none"
                  >
                    {{ member.status }}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </template>
      </div>
    </div>

    <TeamCreate :show="showModal" header="Team" @close="handleCloseTeamModal" @confirm="handleSubmitTeam" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import SideBar from '@/components/SideBar.vue';
// import api from '@/plugins/api';
import TeamCreate from '@/components/teams/TeamCreate.vue';
import router from '@/router';

interface TeamInterface {
  id?: number;
  name?: string;
  description?: string;
  memberCount?: number;
}

interface MemberInterface {
  initials: string;
  name: string;
  role: string;
  squad: string;
  activeTasks: number;
  status: string;
}

const dummyTeams: TeamInterface[] = [
  {
    id: 1,
    name: 'Core Platform',
    description: 'Auth, RBAC, and workspace infrastructure.',
    memberCount: 6,
  },
  {
    id: 2,
    name: 'Growth & API',
    description: 'REST endpoints, billing, and webhooks.',
    memberCount: 5,
  },
  {
    id: 3,
    name: 'Design & Mobile',
    description: 'Design system tokens and iOS companion.',
    memberCount: 4,
  },
];

const members = ref<MemberInterface[]>([
  {
    initials: 'AM',
    name: 'Alex Morgan',
    role: 'Engineering Lead',
    squad: 'Core Platform',
    activeTasks: 7,
    status: 'Active',
  },
  {
    initials: 'SL',
    name: 'Samira Lin',
    role: 'Senior Frontend Engineer',
    squad: 'Core Platform',
    activeTasks: 5,
    status: 'Active',
  },
  {
    initials: 'DK',
    name: 'Devon Kim',
    role: 'Staff Backend Engineer',
    squad: 'Growth & API',
    activeTasks: 6,
    status: 'Active',
  },
  {
    initials: 'PN',
    name: 'Priya Nair',
    role: 'Product Designer',
    squad: 'Design & Mobile',
    activeTasks: 4,
    status: 'Active',
  },
  {
    initials: 'LV',
    name: 'Lucas Vance',
    role: 'QA Automation Lead',
    squad: 'Design & Mobile',
    activeTasks: 0,
    status: 'Invited',
  },
]);

const showModal = ref(false);

let teams = ref<TeamInterface[]>([]);

onMounted(() => {
  // Pansamantalang dummy data; i-uncomment ang fetchAllTeams() kapag live API na
  teams.value = dummyTeams;
  // fetchAllTeams();
});

let listOfTeams = computed(() => {
  return teams.value;
});

const avatarColorClass = (initials: string) => {
  if (initials === 'AM') return 'bg-[#2563EB] text-[#EEEFFF]';
  if (initials === 'SL' || initials === 'PN') return 'bg-[#DBE1FF] text-[#182D63]';
  return 'bg-[#FFDBCD] text-[#581E00]';
};

const copyInviteLink = () => {
  navigator.clipboard?.writeText(window.location.origin + '/invite');
};

/* const fetchAllTeams = async () => {
  await api
    .get('/team', {})
    .then((response) => {
      let res = response.data;

      teams.value = res.map((team: TeamInterface) => ({
        id: team.id,
        name: team.name,
        description: team.description,
      }));
    })
    .catch((error) => {
      console.error(error);
    });
}; */

const handleCloseTeamModal = () => {
  showModal.value = false;
};

const handleSubmitTeam = async (data: TeamInterface) => {
  // Dummy local push para gumana agad habang walang backend
  teams.value.push({
    id: Date.now(),
    name: data.name,
    description: data.description,
    memberCount: 1,
  });
  showModal.value = false;

  /* await api
    .post('/team/create', {
      name: data.name,
      description: data.description,
    })
    .then((response) => {
      console.log(response);
    })
    .catch((error) => {
      console.error(error);
    });
  showModal.value = false;

  fetchAllTeams(); */
};

const goToUserTeams = (id: number, name: string) => {
  router.push(`/users/index/${id}/${name}`);
};
</script>
