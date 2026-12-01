<template>
    <div class="h-screen overflow-hidden flex flex-row bg-[#F7F8FC] text-[#191B23]">
        <SideBar />

        <div class="flex-1 min-w-0 h-full overflow-y-auto p-6">
            <div class="container mx-auto max-w-4xl flex flex-col gap-4">
                <!-- Standardized Compact Header -->
                <div class="flex justify-between items-center pb-3 border-b border-[#D5D8E4]">
                    <div>
                        <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">Sprint</h5>
                        <p class="text-xs text-[#434655] mt-0.5 mb-0">
                            Plan time-boxed iterations and track sprint velocity
                        </p>
                    </div>
                </div>

                <!-- Empty State (i-comment out ang dummy data sa onMounted para makita ito) -->
                <div v-if="!listSprint.length"
                    class="flex flex-col items-center justify-center py-12 px-4 bg-white border border-[#D5D8E4] rounded-xl text-center">
                    <div class="w-11 h-11 rounded-lg bg-[#DBE1FF] text-[#182D63] flex items-center justify-center mb-3">
                        <span class="material-symbols-outlined text-[22px]" aria-hidden="true">sprint</span>
                    </div>
                    <p class="text-base font-semibold text-[#191B23] mb-1">No Sprint yet.</p>
                    <p class="text-xs text-[#434655] max-w-xs m-0">
                        Create a sprint from any project card to start tracking issues and velocity.
                    </p>
                </div>

                <!-- Sprint Content -->
                <template v-if="listSprint.length > 0">
                    <!-- Compact Active Sprint Summary Card -->
                    <section aria-label="Active sprint"
                        class="bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col gap-3">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div class="flex flex-col gap-0.5">
                                <div class="flex items-center gap-2">
                                    <h2 class="text-[15px] leading-5 font-semibold text-[#191B23] m-0">
                                        {{ activeSprint?.title }}
                                    </h2>
                                    <span :class="statusBadgeClass(activeSprint?.status || 'ACTIVE')"
                                        class="text-[11px] font-medium px-2 py-0.5 rounded-full leading-none">
                                        {{ activeSprint?.status }}
                                    </span>
                                </div>
                                <p class="text-xs text-[#434655] tabular-nums m-0">
                                    {{ activeSprint?.description }}
                                </p>
                            </div>

                            <div class="flex items-center gap-4">
                                <div class="text-right">
                                    <p class="text-[11px] font-medium text-[#737686] m-0">Story points</p>
                                    <p class="text-sm font-semibold text-[#191B23] tabular-nums m-0">
                                        {{ activeSprint?.completedPoints ?? 28 }} / {{ activeSprint?.totalPoints ?? 44
                                        }} pts
                                    </p>
                                </div>

                                <!-- Action Buttons wired to your existing handlers -->
                                <div class="flex items-center gap-1.5">
                                    <button type="button" @click="activeSprint && handleViewSprint(activeSprint)"
                                        class="px-2.5 py-1.5 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors">
                                        View
                                    </button>
                                    <button type="button" @click="activeSprint && handleEditSprint(activeSprint)"
                                        class="px-2.5 py-1.5 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors">
                                        Edit
                                    </button>
                                    <button type="button"
                                        @click="activeSprint?.id && getTasksFromSprint(activeSprint.id)"
                                        class="px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors">
                                        Open board
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="w-full h-1.5 rounded-full bg-[#E7E7F3] overflow-hidden">
                            <div class="h-full rounded-full bg-[#2563EB] transition-all duration-150"
                                :style="{ width: `${sprintProgress}%` }"></div>
                        </div>
                    </section>

                    <!-- Compact Sprint Items / Backlog List -->
                    <section aria-label="Sprint backlog"
                        class="bg-white border border-[#D5D8E4] rounded-lg overflow-hidden">
                        <header class="px-4 py-3 border-b border-[#D5D8E4] flex items-center justify-between">
                            <h2 class="text-sm font-semibold text-[#191B23] m-0">Sprint items</h2>
                            <span class="text-xs font-medium text-[#737686] tabular-nums">
                                {{ sprintItems.length }} issues
                            </span>
                        </header>

                        <div class="divide-y divide-[#D5D8E4]">
                            <div v-for="item in sprintItems" :key="item.code"
                                @click="activeSprint?.id && getTasksFromSprint(activeSprint.id)"
                                class="px-4 py-2.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#F3F3FE] transition-colors duration-100">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="font-mono text-xs font-medium text-[#737686] shrink-0">
                                        {{ item.code }}
                                    </span>
                                    <span class="text-sm font-medium text-[#191B23] truncate">
                                        {{ item.title }}
                                    </span>
                                </div>

                                <div class="flex items-center gap-3 shrink-0">
                                    <span :class="statusBadgeClass(item.status)"
                                        class="text-[11px] font-medium px-2 py-0.5 rounded-full leading-none">
                                        {{ item.status }}
                                    </span>
                                    <span class="font-mono text-xs text-[#434655] tabular-nums">
                                        {{ item.points }} pts
                                    </span>
                                    <span :class="avatarColorClass(item.assignee)"
                                        class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium">
                                        {{ item.assignee }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                    <div v-if="!listSprint.length"
                        class="flex flex-col items-center justify-center py-12 px-4 bg-white border border-[#D5D8E4] rounded-xl text-center">
                        <div
                            class="w-11 h-11 rounded-lg bg-[#FFDBCD] text-[#581E00] flex items-center justify-center mb-3">
                            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">sprint</span>
                        </div>
                        <p class="text-base font-semibold text-[#191B23] mb-1">No active sprint yet</p>
                        <p class="text-xs text-[#434655] max-w-xs mb-4">
                            Set a sprint goal, pick a 1- or 2-week cadence, and pull prioritized tasks from your backlog
                            to start shipping.
                        </p>
                        <button type="button" @click="router.push('/projects/index')"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors">
                            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">play_arrow</span>
                            <span>Start first sprint</span>
                        </button>
                    </div>
                    <!-- Other Sprints List (if multiple sprints exist) -->
                    <section v-if="listSprint.length > 1" aria-label="All sprints"
                        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <div v-for="sprint in listSprint" :key="sprint.id" @click="(projectId = sprint.id ?? 0)"
                            class="bg-white border border-[#D5D8E4] rounded-lg p-3.5 flex flex-col justify-between gap-2 cursor-pointer hover:border-[#004AC6] transition-colors">
                            <div class="flex items-center justify-between gap-2">
                                <span class="font-mono text-[11px] font-medium text-[#737686]">{{ sprint.name }}</span>
                                <span :class="statusBadgeClass(sprint.status)"
                                    class="text-[11px] font-medium px-2 py-0.5 rounded-full leading-none">
                                    {{ sprint.status }}
                                </span>
                            </div>
                            <p class="text-sm font-semibold text-[#191B23] m-0">{{ sprint.title }}</p>
                            <p class="text-xs text-[#434655] m-0">{{ sprint.description }}</p>
                            <div class="pt-2 border-t border-[#EDEDF9] flex items-center justify-between text-[11px]">
                                <button type="button" @click.stop="sprint.id && getTasksFromSprint(sprint.id)"
                                    class="text-[#004AC6] font-medium bg-transparent border-0 p-0 hover:underline">
                                    View tasks
                                </button>
                                <div class="flex items-center gap-2">
                                    <button type="button" @click.stop="handleEditSprint(sprint)"
                                        class="text-[#434655] bg-transparent border-0 p-0 hover:text-[#191B23]">
                                        Edit
                                    </button>
                                    <button type="button" @click.stop="sprint.id && handleDeleteSprint(sprint.id)"
                                        class="text-[#BA1A1A] bg-transparent border-0 p-0 hover:underline">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                </template>
            </div>
        </div>

        <UpdateSprint :item="selectedSprint" :show="showUpdateSprint" header="Edit Sprint"
            @confirm="handleConfirmUpdate" @close="handleCloseSprint" />
        <SprintView :item="selectedSprint" :show="showViewSprint" header="View Sprint" @close="hanleCloseSprint" />
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import SideBar from '@/components/SideBar.vue';
import api from '@/plugins/api';
import router from '@/router';
import UpdateSprint from '@/components/sprint/UpdateSprint.vue';
import SprintView from '@/components/sprint/SprintView.vue';

interface SprintInterface {
    id?: number;
    status: string;
    description: string;
    title: string;
    is_active: boolean;
    name: string;
    start_date: string;
    expiration_date: string;
    completedPoints?: number;
    totalPoints?: number;
}

interface SprintIssueItem {
    code: string;
    title: string;
    status: string;
    points: number;
    assignee: string;
}

const dummySprints: SprintInterface[] = [
    {
        id: 12,
        name: 'SPR-12',
        title: 'Sprint 12 · Q4 Platform Release',
        description: 'Nov 24 – Dec 8 · 6 days remaining',
        is_active: true,
        status: 'ACTIVE',
        start_date: '2026-11-24',
        expiration_date: '2026-12-08',
        completedPoints: 28,
        totalPoints: 44,
    },
];

const sprintItems = ref<SprintIssueItem[]>([
    {
        code: 'JIR-098',
        title: 'Build webhook retry queue for Slack alerts',
        status: 'In Progress',
        points: 8,
        assignee: 'AM',
    },
    {
        code: 'JIR-102',
        title: 'Refine Kanban card drag-and-drop focus states',
        status: 'In Progress',
        points: 5,
        assignee: 'SL',
    },
    {
        code: 'JIR-104',
        title: 'Finalize OAuth token refresh flow',
        status: 'To do',
        points: 5,
        assignee: 'SL',
    },
    {
        code: 'JIR-109',
        title: 'Add CSV export to sprint summary',
        status: 'To do',
        points: 3,
        assignee: 'DK',
    },
    {
        code: 'JIR-091',
        title: 'Migrate workspace permissions to RBAC v2',
        status: 'Done',
        points: 8,
        assignee: 'DK',
    },
]);

const projectId = ref(0);

onMounted(() => {
    // Pansamantalang dummy data; i-uncomment ang fetchAllSprint() kapag live API na
    sprints.value = dummySprints;
    // fetchAllSprint();
});

let sprints = ref<SprintInterface[]>([]);

const showUpdateSprint = ref(false);
const showViewSprint = ref(false);
const selectedSprint = ref<SprintInterface>();

const listSprint = computed(() => {
    return sprints.value;
});

const activeSprint = computed(() => {
    return listSprint.value[0];
});

const sprintProgress = computed(() => {
    const completed = activeSprint.value?.completedPoints ?? 28;
    const total = activeSprint.value?.totalPoints ?? 44;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
});

const statusBadgeClass = (status: string) => {
    const s = status.toLowerCase();
    if (s === 'active' || s === 'done') return 'bg-[#DCFCE7] text-[#14532D]';
    if (s === 'in progress' || s === 'at risk') return 'bg-[#FEF3C7] text-[#78350F]';
    return 'bg-[#EDEDF9] text-[#434655]';
};

const avatarColorClass = (initials: string) => {
    if (initials === 'AM') return 'bg-[#2563EB] text-[#EEEFFF]';
    if (initials === 'SL') return 'bg-[#DBE1FF] text-[#182D63]';
    return 'bg-[#FFDBCD] text-[#581E00]';
};

const fetchAllSprint = async () => {
    await api
        .get('/sprint', {})
        .then((response) => {
            let res = response.data;

            sprints.value = res.map((sprint: SprintInterface) => ({
                id: sprint.id,
                name: sprint.name,
                title: sprint.title,
                description: sprint.description,
                isActive: sprint.is_active,
                status: sprint.status.toUpperCase(),
                start_date: sprint.start_date,
                expiration_date: sprint.expiration_date,
            }));
        })
        .catch((error) => {
            console.error(error);
        });
};

const getTasksFromSprint = (id: number) => {
    router.push(`/task/${id}`);
};

const handleConfirmUpdate = async (data: SprintInterface) => {
    showUpdateSprint.value = false;

    await api
        .put(`/sprint/updateSprint/${data?.id}`, {
            description: data.description,
            name: data.name,
            status: data.status,
            title: data.title,
            is_active: data.is_active,
            start_date: data.start_date,
            expiration_date: data.expiration_date,
        })
        .then((response) => {
            console.log(response);
        })
        .catch((error) => {
            console.error(error);
        });
    fetchAllSprint();
};

const handleEditSprint = (item: SprintInterface) => {
    selectedSprint.value = { ...item };
    showUpdateSprint.value = true;
};

const handleCloseSprint = () => {
    showUpdateSprint.value = false;
};

const handleViewSprint = async (item: SprintInterface) => {
    console.log(item);
    selectedSprint.value = { ...item };
    showViewSprint.value = true;
};

const hanleCloseSprint = async () => {
    showViewSprint.value = false;
};

const handleDeleteSprint = async (id: number) => {
    let isDelete = confirm('Are you sure to delete this sprint? ');
    if (!isDelete) {
        return;
    }

    console.log(isDelete);
    await api
        .post(`/sprint/deactivateSprint`, {
            id: id,
            is_active: false,
        })
        .then((response) => {
            console.log(response);
        })
        .catch((error) => {
            console.error(error);
        });

    fetchAllSprint();
};
</script>