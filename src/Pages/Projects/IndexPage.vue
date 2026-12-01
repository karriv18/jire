<template>
    <div class="h-screen overflow-hidden flex flex-row bg-[#F7F8FC] text-[#191B23]">
        <SideBar />

        <div class="flex-1 min-w-0 h-full overflow-y-auto p-6">
            <div class="container mx-auto max-w-4xl flex flex-col gap-4">
                <!-- Header -->
                <div class="flex justify-between items-center pb-3 border-b border-[#D5D8E4]">
                    <div>
                        <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">Projects</h5>
                        <p class="text-xs text-[#434655] mt-0.5 mb-0">
                            Organize initiatives, repositories, and sprint backlogs
                        </p>
                    </div>
                    <button type="button"
                        class="px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white hover:bg-[#2563EB] transition-colors"
                        @click="showModal = true">
                        +
                    </button>
                </div>

                <!-- Empty State (i-comment out ang projects.value = dummyProjects sa onMounted para makita ito) -->
                <div v-if="!listProjects.length"
                    class="flex flex-col items-center justify-center py-12 px-4 bg-white border border-[#D5D8E4] rounded-xl text-center">
                    <div class="w-11 h-11 rounded-lg bg-[#DBE1FF] text-[#182D63] flex items-center justify-center mb-3">
                        <span class="material-symbols-outlined text-[22px]" aria-hidden="true">folder_special</span>
                    </div>
                    <p class="text-base font-semibold text-[#191B23] mb-1">No Projects yet.</p>
                    <p class="text-xs text-[#434655] max-w-xs mb-4">
                        Create your first project to group tasks and plan sprints with your team.
                    </p>
                    <button type="button"
                        class="px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white text-sm hover:bg-[#2563EB] transition-colors"
                        @click="showModal = true">
                        + Create project
                    </button>
                </div>

                <!-- Stitch Projects Grid -->
                <section v-if="listProjects.length > 0" aria-label="Project list"
                    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch">
                    <div v-for="project in listProjects" :key="project.id" role="button" tabindex="0"
                        @click="(showSprintModal = true), (projectId = project?.id ?? 0)"
                        @keydown.enter="(showSprintModal = true), (projectId = project?.id ?? 0)"
                        class="h-full bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col justify-between gap-3 cursor-pointer hover:border-[#004AC6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004AC6] transition-colors duration-100">
                        <div class="flex flex-col gap-1.5">
                            <header class="flex items-center justify-between gap-2">
                                <span class="font-mono text-[11px] font-medium text-[#737686]">{{ project.name }}</span>
                                <span :class="statusBadgeClass(project.status)"
                                    class="text-[11px] font-medium px-2 py-0.5 rounded-full leading-none">
                                    {{ project.status }}
                                </span>
                            </header>
                            <h2 class="text-[15px] leading-5 font-semibold text-[#191B23] m-0">{{ project.title }}</h2>
                            <p class="text-xs leading-relaxed text-[#434655] line-clamp-2 m-0">{{ project.description }}
                            </p>
                        </div>

                        <div class="flex flex-col gap-1.5">
                            <div
                                class="flex items-center justify-between text-[11px] font-medium text-[#434655] tabular-nums">
                                <span>{{ project.completedTasks ?? 0 }} / {{ project.totalTasks ?? 0 }} tasks</span>
                                <span>{{ project.progress ?? 0 }}%</span>
                            </div>

                            <div class="w-full h-1.5 rounded-full bg-[#E7E7F3] overflow-hidden">
                                <div class="h-full rounded-full transition-all duration-150"
                                    :class="progressBarClass(project.status)"
                                    :style="{ width: `${project.progress ?? 0}%` }"></div>
                            </div>

                            <footer class="pt-1 flex items-center justify-between text-[#434655]">
                                <div class="flex items-center gap-1">
                                    <span v-for="(member, idx) in (project.members || ['AM'])" :key="idx"
                                        :class="avatarColorClass(idx)"
                                        class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium ring-1 ring-white">
                                        {{ member }}
                                    </span>
                                </div>
                                <span class="text-[11px] font-medium tabular-nums text-[#737686]">
                                    {{ project.updatedAt || 'Updated recently' }}
                                </span>
                            </footer>
                        </div>
                    </div>
                </section>
            </div>
        </div>

        <CreateProject :show="showModal" header="Create Project" @confirm="handleConfirm" @close="handleClose" />
        <CreateProject :show="showSprintModal" header="Create Sprint" @confirm="handleConfirmSprint"
            @close="handleCloseSprint" />
    </div>
</template>

<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import { computed, onMounted, ref } from 'vue';
import api from '@/plugins/api';
import CreateProject from '@/components/projects/CreateProject.vue';

interface ProjectInterface {
    id?: number;
    status: string;
    description: string;
    title: string;
    is_active: boolean;
    name: string;
    start_date?: Date;
    expiration_date?: Date;
    completedTasks?: number;
    totalTasks?: number;
    progress?: number;
    members?: string[];
    updatedAt?: string;
}

const dummyProjects: ProjectInterface[] = [
    {
        id: 1,
        name: 'JIR',
        title: 'Platform Core',
        description: 'Core workspace engine, RBAC permissions, and audit logs.',
        is_active: true,
        status: 'Active',
        completedTasks: 29,
        totalTasks: 42,
        progress: 68,
        members: ['AM', 'SL', 'DK'],
        updatedAt: 'Updated 2h ago',
    },
    {
        id: 2,
        name: 'AUTH',
        title: 'OAuth & SSO v2',
        description: 'SAML identity federation and token rotation service.',
        is_active: true,
        status: 'Active',
        completedTasks: 15,
        totalTasks: 18,
        progress: 83,
        members: ['SL', 'AM'],
        updatedAt: 'Updated 5h ago',
    },
    {
        id: 3,
        name: 'API',
        title: 'Public REST API',
        description: 'Rate-limited developer endpoints and webhook delivery.',
        is_active: true,
        status: 'At risk',
        completedTasks: 13,
        totalTasks: 31,
        progress: 42,
        members: ['DK', 'AM'],
        updatedAt: 'Updated 1d ago',
    },
    {
        id: 4,
        name: 'MOB',
        title: 'Mobile Companion',
        description: 'iOS and Android triage app for sprint notifications.',
        is_active: true,
        status: 'Planning',
        completedTasks: 4,
        totalTasks: 24,
        progress: 17,
        members: ['PN', 'LV'],
        updatedAt: 'Updated 2d ago',
    },
    {
        id: 5,
        name: 'BILL',
        title: 'Billing Engine',
        description: 'Seat-based invoicing, Stripe webhooks, and usage meters.',
        is_active: true,
        status: 'Active',
        completedTasks: 20,
        totalTasks: 22,
        progress: 91,
        members: ['DK', 'SL'],
        updatedAt: 'Updated 3d ago',
    },
    {
        id: 6,
        name: 'DS',
        title: 'Design System',
        description: 'Shared tokens, typography scale, and component kit.',
        is_active: true,
        status: 'Shipped',
        completedTasks: 19,
        totalTasks: 19,
        progress: 100,
        members: ['PN', 'AM'],
        updatedAt: 'Updated 1w ago',
    },
];

onMounted(() => {
    projects.value = dummyProjects;
    // fetchAllProject();
});

const projects = ref<ProjectInterface[]>([]);

const listProjects = computed(() => {
    return projects.value;
});

const showModal = ref(false);
const showSprintModal = ref(false);
const projectId = ref(0);

const statusBadgeClass = (status: string) => {
    const s = status.toLowerCase();
    if (s === 'active') return 'bg-[#DCFCE7] text-[#14532D]';
    if (s === 'at risk') return 'bg-[#FEF3C7] text-[#78350F]';
    return 'bg-[#EDEDF9] text-[#434655]';
};

const progressBarClass = (status: string) => {
    const s = status.toLowerCase();
    if (s === 'active') return 'bg-[#2563EB]';
    if (s === 'at risk') return 'bg-[#F97316]';
    if (s === 'planning') return 'bg-[#06B6D4]';
    return 'bg-[#64748B]';
};

const avatarColorClass = (index: number) => {
    const palette = [
        'bg-[#2563EB] text-[#EEEFFF]',
        'bg-[#DBE1FF] text-[#182D63]',
        'bg-[#FFDBCD] text-[#581E00]',
    ];
    return palette[index % palette.length];
};

const fetchAllProject = () => {
    api.get('/project', {})
        .then((response) => {
            let res = response.data;

            projects.value = res.map((project: ProjectInterface) => ({
                id: project.id,
                name: project.name,
                title: project.title,
                description: project.description,
                isActive: project.is_active,
                status: project.status.toUpperCase(),
            }));
        })
        .catch((error) => {
            console.error(error);
        });
};

const handleConfirm = async (data: ProjectInterface) => {
    showModal.value = false;

    await api
        .post('/project/addProject', {
            name: data.name,
            status: 'todo',
            description: data.description,
            title: data.title,
            is_active: 1,
            start_date: data.start_date,
            expiration_date: data.expiration_date,
        })
        .then((response) => {
            console.log(response);
        })
        .catch((error) => {
            console.log(error);
        });
    await fetchAllProject();
};

const handleClose = () => {
    showModal.value = false;
};

const handleConfirmSprint = async (data: ProjectInterface) => {
    showSprintModal.value = false;

    api.post('/sprint/addSprint', {
        name: data.name,
        status: 'todo',
        description: data.description,
        title: data.title,
        is_active: 1,
        start_date: data.start_date,
        expiration_date: data.expiration_date,
        project_id: projectId.value,
    })
        .then((response) => {
            console.log(response);
        })
        .catch((error) => {
            console.error(error);
        });
};

const handleCloseSprint = () => {
    showSprintModal.value = false;
};
</script>