<template>
  <div class="min-h-screen flex flex-row bg-[#F7F8FC] text-[#191B23]">
    <SideBar />

    <div class="flex-1 min-w-0 p-6">
      <div class="container mx-auto flex flex-col gap-4">
        <div class="flex flex-wrap justify-between items-center gap-3 pb-3 border-b border-[#D5D8E4]">
          <div class="flex flex-col gap-0.5">
            <nav aria-label="Breadcrumb" class="flex items-center gap-1 text-xs text-[#434655]">
              <button
                type="button"
                @click="$router.push('/teams/index')"
                class="bg-transparent border-0 p-0 text-[#434655] hover:text-[#191B23] transition-colors"
              >
                Teams
              </button>
              <span aria-hidden="true">/</span>
              <span class="text-[#191B23] font-medium">{{ displayTeamName }}</span>
            </nav>

            <div class="flex items-center gap-2">
              <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">
                Users <span class="text-[#737686] font-normal">{{ teamName }}</span>
              </h5>
              <span class="font-mono text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#DBE1FF] text-[#182D63] tabular-nums">
                {{ filteredUsers.length }} members
              </span>
            </div>
          </div>

          <button
            type="button"
            class="px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white hover:bg-[#2563EB] transition-colors"
            @click="showModal = true"
          >
            +
          </button>
        </div>

        <!-- Members Table Card -->
        <section
          aria-label="Squad members"
          class="bg-white border border-[#D5D8E4] rounded-lg overflow-hidden"
        >
          <!-- Compact Toolbar -->
          <div class="px-4 py-3 border-b border-[#D5D8E4] flex flex-wrap items-center justify-between gap-3 bg-white">
            <div class="flex flex-wrap items-center gap-2">
              <div class="relative w-60">
                <span
                  class="material-symbols-outlined text-[16px] text-[#737686] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  v-model="searchQuery"
                  type="search"
                  aria-label="Search members"
                  placeholder="Search name, email, role..."
                  class="w-full pl-8 pr-3 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
                />
              </div>

              <div
                role="group"
                aria-label="Filter by discipline"
                class="inline-flex items-center p-0.5 rounded bg-[#F3F3FE] border border-[#D5D8E4] gap-0.5"
              >
                <button
                  v-for="tab in disciplineTabs"
                  :key="tab"
                  type="button"
                  @click="activeDiscipline = tab"
                  :class="
                    activeDiscipline === tab
                      ? 'bg-white text-[#191B23] shadow-xs'
                      : 'bg-transparent text-[#434655] hover:text-[#191B23]'
                  "
                  class="px-2.5 py-1 rounded border-0 text-[11px] font-medium transition-colors"
                >
                  {{ tab }}
                </button>
              </div>
            </div>

            <span class="font-mono text-[11px] text-[#737686] tabular-nums">
              Showing {{ filteredUsers.length }} of {{ listOfUsers.length }}
            </span>
          </div>

          <!-- Empty State -->
          <div v-if="!filteredUsers.length" class="py-12 px-4 text-center">
            <p class="text-sm font-semibold text-[#191B23] mb-1">No users found</p>
            <p class="text-xs text-[#434655] m-0">
              Try adjusting your search filter or click + to add a member.
            </p>
          </div>

          <!-- Responsive Table -->
          <div v-if="filteredUsers.length > 0" class="overflow-x-auto max-h-[65vh] overflow-y-auto">
            <table class="w-full text-left border-collapse">
              <thead class="sticky top-0 z-10">
                <tr class="border-b border-[#D5D8E4] bg-[#F3F3FE]">
                  <th scope="col" class="w-12 px-4 py-2.5 text-[11px] font-semibold text-[#434655] uppercase tracking-wider">#</th>
                  <th scope="col" class="px-4 py-2.5 text-[11px] font-semibold text-[#434655] uppercase tracking-wider">Name</th>
                  <th scope="col" class="px-4 py-2.5 text-[11px] font-semibold text-[#434655] uppercase tracking-wider">Email</th>
                  <th scope="col" class="px-4 py-2.5 text-[11px] font-semibold text-[#434655] uppercase tracking-wider">Team</th>
                  <th scope="col" class="px-4 py-2.5 text-[11px] font-semibold text-[#434655] uppercase tracking-wider">Position</th>
                  <th scope="col" class="w-24 px-4 py-2.5 text-[11px] font-semibold text-[#434655] uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#D5D8E4]">
                <tr
                  v-for="(user, index) in filteredUsers"
                  :key="user.id ?? index"
                  class="hover:bg-[#F3F3FE]/70 transition-colors duration-100"
                >
                  <td class="px-4 py-2.5 align-middle font-mono text-xs text-[#737686] tabular-nums">
                    {{ String(index + 1).padStart(2, '0') }}
                  </td>
                  <td class="px-4 py-2.5 align-middle">
                    <div class="flex items-center gap-2.5">
                      <span
                        :class="avatarColorClass(index)"
                        class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium shrink-0"
                      >
                        {{ getInitials(user.name) }}
                      </span>
                      <div class="flex flex-col">
                        <div class="flex items-center gap-1.5">
                          <span class="text-sm font-medium text-[#191B23] leading-tight">{{ user.name }}</span>
                          <span
                            v-if="user.isLead"
                            class="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#DBE1FF] text-[#182D63] leading-none"
                          >
                            Lead
                          </span>
                        </div>
                        <span class="font-mono text-[11px] text-[#737686]">
                          {{ user.handle || `@${user.name.toLowerCase().replace(/\s+/g, '')}` }}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td class="px-4 py-2.5 align-middle text-xs text-[#434655]">
                    {{ user.email }}
                  </td>
                  <td class="px-4 py-2.5 align-middle">
                    <span class="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EDEDF9] text-[#434655]">
                      {{ user.team?.name || 'Unassigned' }}
                    </span>
                  </td>
                  <td class="px-4 py-2.5 align-middle text-xs text-[#191B23]">
                    {{ user.position?.name || 'Member' }}
                  </td>
                  <td class="px-4 py-2.5 align-middle text-right">
                    <div class="inline-flex items-center justify-end gap-1">
                      <button
                        type="button"
                        @click="showModalModify(user)"
                        :aria-label="`Edit ${user.name}`"
                        class="inline-flex items-center justify-center w-7 h-7 rounded border-0 bg-transparent text-[#434655] hover:bg-[#EDEDF9] hover:text-[#191B23] transition-colors"
                      >
                        <span class="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>
                      </button>
                      <button
                        type="button"
                        @click="removeUser(user.id)"
                        :aria-label="`Remove ${user.name}`"
                        class="inline-flex items-center justify-center w-7 h-7 rounded border-0 bg-transparent text-[#434655] hover:bg-[#FFDAD6] hover:text-[#93000A] transition-colors"
                      >
                        <span class="material-symbols-outlined text-[16px]" aria-hidden="true">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Compact Table Footer -->
          <div class="px-4 py-2.5 border-t border-[#D5D8E4] bg-[#F3F3FE] flex items-center justify-between gap-3">
            <span class="text-xs text-[#434655]">
              Active squad · All {{ filteredUsers.length }} seats assigned
            </span>
            <div class="inline-flex items-center gap-1">
              <button
                type="button"
                disabled
                class="px-2.5 py-1 rounded border border-[#D5D8E4] bg-[#EDEDF9] text-[#737686] text-[11px] font-medium cursor-not-allowed"
              >
                Previous
              </button>
              <button
                type="button"
                disabled
                class="px-2.5 py-1 rounded border border-[#D5D8E4] bg-[#EDEDF9] text-[#737686] text-[11px] font-medium cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </section>

        <UserCreate :show="showModal" header="Add User" @close="hideModal" @confirm="handleConfirm" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
// import api from '@/plugins/api';
import UserCreate from '@/components/users/UserCreate.vue';

const showModal = ref(false);
const route = useRoute();
const teamId = route.params.team_id;
const teamName = route.params.team_name ? '/ ' + route.params.team_name : '';
const displayTeamName = computed(() => (route.params.team_name as string) || 'All Squads');

interface TeamInterface {
  id: number;
  name: string;
}

interface PositionInterface {
  id: number;
  name: string;
}

interface UserInterface {
  id: number;
  name: string;
  email: string;
  handle?: string;
  isLead?: boolean;
  discipline?: 'Engineering' | 'Design' | 'QA';
  position?: PositionInterface;
  team?: TeamInterface;
}

const dummyUsers: UserInterface[] = [
  {
    id: 1,
    name: 'Devon Kim',
    handle: '@devonk',
    email: 'devon@jirac.io',
    discipline: 'Engineering',
    team: { id: 2, name: 'Growth & API' },
    position: { id: 1, name: 'Staff Backend Engineer' },
  },
  {
    id: 2,
    name: 'Alex Morgan',
    handle: '@alexm',
    isLead: true,
    email: 'alex@jirac.io',
    discipline: 'Engineering',
    team: { id: 2, name: 'Growth & API' },
    position: { id: 2, name: 'Engineering Lead' },
  },
  {
    id: 3,
    name: 'Samira Lin',
    handle: '@samiral',
    email: 'samira@jirac.io',
    discipline: 'Engineering',
    team: { id: 2, name: 'Growth & API' },
    position: { id: 3, name: 'Senior Frontend Engineer' },
  },
  {
    id: 4,
    name: 'Priya Nair',
    handle: '@priyan',
    email: 'priya@jirac.io',
    discipline: 'Design',
    team: { id: 2, name: 'Growth & API' },
    position: { id: 4, name: 'Product Designer' },
  },
  {
    id: 5,
    name: 'Lucas Vance',
    handle: '@lucasv',
    email: 'lucas@jirac.io',
    discipline: 'QA',
    team: { id: 2, name: 'Growth & API' },
    position: { id: 5, name: 'QA Automation Lead' },
  },
];

onMounted(() => {
  // Pansamantalang dummy data; i-uncomment ang fetchUsers() kapag live API na
  users.value = dummyUsers;
  // fetchUsers();
});

let users = ref<UserInterface[]>([]);
const searchQuery = ref('');
const disciplineTabs = ['All', 'Engineering', 'Design', 'QA'] as const;
const activeDiscipline = ref<(typeof disciplineTabs)[number]>('All');

const listOfUsers = computed(() => {
  if (!teamId) return users.value;
  const matched = users.value.filter((user: UserInterface) => user.team?.id == Number(teamId));
  // Fallback sa dummyUsers kapag iba ang team_id sa route para may makita agad sa preview
  return matched.length > 0 ? matched : users.value;
});

const filteredUsers = computed(() => {
  return listOfUsers.value.filter((user) => {
    const matchesDiscipline =
      activeDiscipline.value === 'All' || user.discipline === activeDiscipline.value;
    const q = searchQuery.value.trim().toLowerCase();
    const matchesSearch =
      !q ||
      user.name.toLowerCase().includes(q) ||
      user.email.toLowerCase().includes(q) ||
      (user.position?.name || '').toLowerCase().includes(q);
    return matchesDiscipline && matchesSearch;
  });
});

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

const avatarColorClass = (index: number) => {
  const palette = [
    'bg-[#FFDBCD] text-[#581E00]',
    'bg-[#2563EB] text-[#EEEFFF]',
    'bg-[#DBE1FF] text-[#182D63]',
  ];
  return palette[index % palette.length];
};

/* const fetchUsers = async () => {
  await api
    .get('/employee/index', {})
    .then((response) => {
      let res = response.data.employee;
      users.value = res.map((user: UserInterface) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        team: user.team,
        position: user.position,
      }));
    })
    .catch((error) => {
      console.error(error);
    });
}; */

const hideModal = () => {
  showModal.value = false;
};

const showModalModify = (user: UserInterface) => {
  console.log('Modify user:', user);
};

const removeUser = (id: number) => {
  users.value = users.value.filter((u) => u.id !== id);
};

const handleConfirm = (data?: any) => {
  if (data?.name) {
    users.value.push({
      id: Date.now(),
      name: data.name,
      email: data.email || 'member@jirac.io',
      discipline: 'Engineering',
      team: { id: Number(teamId) || 2, name: displayTeamName.value },
      position: { id: 99, name: data.position || 'Team Member' },
    });
  }
  showModal.value = false;
};
</script>