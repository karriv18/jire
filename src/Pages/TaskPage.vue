<template>
    <div class="min-h-screen flex flex-row bg-[#F7F8FC] text-[#191B23]">
        <SideBar />

        <div class="flex-1 p-6">
            <div class="container mx-auto flex flex-col gap-4">
                <!-- Standardized Compact Header -->
                <div class="flex justify-between items-center pb-3 border-b border-[#D5D8E4]">
                    <div>
                        <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">Tasks</h5>
                        <p class="text-xs text-[#434655] mt-0.5 mb-0">
                            Drag cards between columns or click any task to edit details
                        </p>
                    </div>

                    <button type="button"
                        class="px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white hover:bg-[#2563EB] transition-colors"
                        @click="showModal = true">
                        +
                    </button>
                </div>

                <!-- 3-Column Kanban Board -->
                <section aria-label="Task board" class="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                    <!-- Column: To do -->
                    <div class="bg-[#F3F3FE] border border-[#D5D8E4] rounded-lg p-3 flex flex-col gap-2.5"
                        @drop="onDrop($event, 'todo')" @dragover.prevent @dragenter.prevent>
                        <header class="flex items-center justify-between gap-2 px-1">
                            <div class="flex items-center gap-2">
                                <span class="w-2 h-2 rounded-full bg-[#06B6D4]"></span>
                                <h6 class="text-sm font-semibold text-[#191B23] m-0">To do</h6>
                                <span role="status"
                                    class="inline-flex items-center justify-center min-w-5 h-4 px-1.5 rounded-full bg-[#E7E7F3] text-[#434655] text-[11px] font-medium tabular-nums">
                                    {{ listToDo.length }}
                                </span>
                            </div>
                        </header>

                        <div class="flex flex-col gap-2 max-h-[62vh] overflow-y-auto pr-0.5">
                            <div v-for="item in listToDo" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)" @click="showTask(item)"
                                class="bg-white border border-[#D5D8E4] rounded-md p-3 cursor-pointer hover:border-[#004AC6] transition-colors duration-100">
                                <div class="flex items-center justify-between gap-2 mb-1.5">
                                    <span class="font-mono text-[11px] font-medium text-[#737686]">{{ item.name
                                        }}</span>
                                    <span :class="priorityBadgeClass(item.priority)"
                                        class="text-[11px] font-medium px-2 py-0.5 rounded-full leading-none">
                                        {{ item.priority || 'Medium' }}
                                    </span>
                                </div>
                                <p class="text-sm font-medium text-[#191B23] mb-2.5 leading-snug">{{ item.title }}</p>
                                <div class="flex items-center justify-between gap-2 text-[#434655]">
                                    <span class="text-[11px] font-medium text-[#737686] tabular-nums">
                                        {{ item.dueDate || `${item.storyPoints} pts` }}
                                    </span>
                                    <span :class="avatarColorClass(item.assignee)"
                                        class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium">
                                        {{ item.assignee || 'AM' }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button type="button" @click="showModal = true"
                            class="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded border border-dashed border-[#D5D8E4] bg-transparent text-[#434655] hover:bg-white hover:text-[#191B23] text-xs font-medium transition-colors duration-100">
                            <span class="material-symbols-outlined text-[15px]" aria-hidden="true">add</span>
                            <span>Add task</span>
                        </button>
                    </div>

                    <!-- Column: In Progress -->
                    <div class="bg-[#F3F3FE] border border-[#D5D8E4] rounded-lg p-3 flex flex-col gap-2.5"
                        @drop="onDrop($event, 'in_progress')" @dragover.prevent @dragenter.prevent>
                        <header class="flex items-center justify-between gap-2 px-1">
                            <div class="flex items-center gap-2">
                                <span class="w-2 h-2 rounded-full bg-[#F97316]"></span>
                                <h6 class="text-sm font-semibold text-[#191B23] m-0">In Progress</h6>
                                <span role="status"
                                    class="inline-flex items-center justify-center min-w-5 h-4 px-1.5 rounded-full bg-[#E7E7F3] text-[#434655] text-[11px] font-medium tabular-nums">
                                    {{ listInProgress.length }}
                                </span>
                            </div>
                        </header>

                        <div class="flex flex-col gap-2 max-h-[62vh] overflow-y-auto pr-0.5">
                            <div v-for="item in listInProgress" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)" @click="showTask(item)"
                                class="bg-white border border-[#D5D8E4] rounded-md p-3 cursor-pointer hover:border-[#004AC6] transition-colors duration-100">
                                <div class="flex items-center justify-between gap-2 mb-1.5">
                                    <span class="font-mono text-[11px] font-medium text-[#737686]">{{ item.name
                                        }}</span>
                                    <span :class="priorityBadgeClass(item.priority)"
                                        class="text-[11px] font-medium px-2 py-0.5 rounded-full leading-none">
                                        {{ item.priority || 'Medium' }}
                                    </span>
                                </div>
                                <p class="text-sm font-medium text-[#191B23] mb-2.5 leading-snug">{{ item.title }}</p>
                                <div class="flex items-center justify-between gap-2 text-[#434655]">
                                    <span class="text-[11px] font-medium text-[#737686] tabular-nums">
                                        {{ item.dueDate || `${item.storyPoints} pts` }}
                                    </span>
                                    <span :class="avatarColorClass(item.assignee)"
                                        class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium">
                                        {{ item.assignee || 'AM' }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button type="button" @click="showModal = true"
                            class="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded border border-dashed border-[#D5D8E4] bg-transparent text-[#434655] hover:bg-white hover:text-[#191B23] text-xs font-medium transition-colors duration-100">
                            <span class="material-symbols-outlined text-[15px]" aria-hidden="true">add</span>
                            <span>Add task</span>
                        </button>
                    </div>

                    <!-- Column: Done -->
                    <div class="bg-[#F3F3FE] border border-[#D5D8E4] rounded-lg p-3 flex flex-col gap-2.5"
                        @drop="onDrop($event, 'done')" @dragover.prevent @dragenter.prevent>
                        <header class="flex items-center justify-between gap-2 px-1">
                            <div class="flex items-center gap-2">
                                <span class="w-2 h-2 rounded-full bg-[#64748B]"></span>
                                <h6 class="text-sm font-semibold text-[#191B23] m-0">Done</h6>
                                <span role="status"
                                    class="inline-flex items-center justify-center min-w-5 h-4 px-1.5 rounded-full bg-[#E7E7F3] text-[#434655] text-[11px] font-medium tabular-nums">
                                    {{ listDone.length }}
                                </span>
                            </div>
                        </header>

                        <div class="flex flex-col gap-2 max-h-[62vh] overflow-y-auto pr-0.5">
                            <div v-for="item in listDone" :key="item.id" draggable="true"
                                @dragstart="startDrag($event, item)" @click="showTask(item)"
                                class="bg-white border border-[#D5D8E4] rounded-md p-3 cursor-pointer hover:border-[#004AC6] transition-colors duration-100">
                                <div class="flex items-center justify-between gap-2 mb-1.5">
                                    <span class="font-mono text-[11px] font-medium text-[#737686]">{{ item.name
                                        }}</span>
                                    <span
                                        class="text-[11px] font-medium px-2 py-0.5 rounded-full leading-none bg-[#DCFCE7] text-[#14532D]">
                                        Shipped
                                    </span>
                                </div>
                                <p class="text-sm font-medium text-[#191B23] mb-2.5 leading-snug">{{ item.title }}</p>
                                <div class="flex items-center justify-between gap-2 text-[#434655]">
                                    <span class="text-[11px] font-medium text-[#737686] tabular-nums">
                                        {{ item.dueDate || `${item.storyPoints} pts` }}
                                    </span>
                                    <span :class="avatarColorClass(item.assignee)"
                                        class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium">
                                        {{ item.assignee || 'AM' }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button type="button" @click="showModal = true"
                            class="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded border border-dashed border-[#D5D8E4] bg-transparent text-[#434655] hover:bg-white hover:text-[#191B23] text-xs font-medium transition-colors duration-100">
                            <span class="material-symbols-outlined text-[15px]" aria-hidden="true">add</span>
                            <span>Add task</span>
                        </button>
                    </div>
                </section>

                <BaseModalInput :show="showModal" header="Form Task" @confirm="handleConfirm" @close="handleClose" />
                <BaseModalUpdate :task="selectedTask" :show="showModalUpdate" header="Update task"
                    @confirm="handleConfirmUpdate" @close="handleCloseUpdate" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import SideBar from '../components/SideBar.vue';
import api from '@/plugins/api';
import { useAuthStore } from '@/stores/auth';
import BaseModalInput from '@/components/common/BaseModalInput.vue';
import BaseModalUpdate from '@/components/common/BaseModalUpdate.vue';
import { useRoute } from 'vue-router';

interface TaskInterface {
    id: number;
    title?: string;
    status: string;
    name: string;
    storyPoints: number;
    description: string;
    comments?: string;
    user_type?: string;
    employee_id?: number;
    priority?: string;
    dueDate?: string;
    assignee?: string;
}

const dummyTasks: TaskInterface[] = [
    {
        id: 1,
        name: 'JIR-104',
        title: 'Finalize OAuth refresh',
        description: 'Complete token rotation and session refresh endpoints.',
        storyPoints: 5,
        status: 'todo',
        priority: 'High',
        dueDate: 'Due Dec 4',
        assignee: 'SL',
    },
    {
        id: 2,
        name: 'JIR-109',
        title: 'Add CSV sprint export',
        description: 'Allow exporting sprint backlog items to CSV format.',
        storyPoints: 3,
        status: 'todo',
        priority: 'Medium',
        dueDate: 'Due Dec 6',
        assignee: 'DK',
    },
    {
        id: 3,
        name: 'JIR-112',
        title: 'Update shortcut guide',
        description: 'Document new keyboard shortcuts in the help modal.',
        storyPoints: 2,
        status: 'todo',
        priority: 'Low',
        dueDate: 'Due Dec 9',
        assignee: 'AM',
    },
    {
        id: 4,
        name: 'JIR-098',
        title: 'Build webhook retry queue for Slack alerts',
        description: 'Implement exponential backoff for failed Slack webhook deliveries.',
        storyPoints: 8,
        status: 'in_progress',
        priority: 'High',
        dueDate: 'Due Dec 2',
        assignee: 'AM',
    },
    {
        id: 5,
        name: 'JIR-102',
        title: 'Refine Kanban card drag-and-drop focus states',
        description: 'Ensure smooth drag feedback and accessible focus outlines.',
        storyPoints: 5,
        status: 'in_progress',
        priority: 'Medium',
        dueDate: 'Due Dec 3',
        assignee: 'SL',
    },
    {
        id: 6,
        name: 'JIR-091',
        title: 'Migrate workspace permissions to RBAC v2',
        description: 'Roll out role-based access controls across workspace routes.',
        storyPoints: 8,
        status: 'done',
        priority: 'Shipped',
        dueDate: 'Nov 28',
        assignee: 'DK',
    },
    {
        id: 7,
        name: 'JIR-094',
        title: 'Add weekly velocity chart to Dashboard',
        description: 'Render completed vs pending task trends on the dashboard.',
        storyPoints: 5,
        status: 'done',
        priority: 'Shipped',
        dueDate: 'Nov 27',
        assignee: 'AM',
    },
];

onMounted(() => {
    // Pansamantalang dummy data; i-uncomment ang fetchData() kapag live API na
    items.value = dummyTasks;
    // fetchData();
});

const authStore = useAuthStore();
const route = useRoute();
const showModal = ref(false);
const showModalUpdate = ref(false);

const sprintId = route.params.sprint_id;
let items = ref<TaskInterface[]>([]);
const selectedTask = ref<TaskInterface | null>(null);

const priorityBadgeClass = (priority?: string) => {
    const p = (priority || '').toLowerCase();
    if (p === 'high') return 'bg-[#FEF3C7] text-[#78350F]';
    if (p === 'shipped' || p === 'done') return 'bg-[#DCFCE7] text-[#14532D]';
    return 'bg-[#EDEDF9] text-[#434655]';
};

const avatarColorClass = (initials?: string) => {
    if (initials === 'AM') return 'bg-[#2563EB] text-[#EEEFFF]';
    if (initials === 'SL') return 'bg-[#DBE1FF] text-[#182D63]';
    return 'bg-[#FFDBCD] text-[#581E00]';
};

const handleClose = () => {
    showModal.value = false;
};

const handleCloseUpdate = () => {
    showModalUpdate.value = false;
};

const handleConfirmUpdate = async (data: TaskInterface) => {
    showModalUpdate.value = false;
    const employeeId = authStore.getId();

    await api
        .put(`tasks/updateTask/${data?.id}`, {
            description: data.description,
            name: data.name,
            status: data.status,
            story_points: data.storyPoints,
            employee_id: employeeId,
            title: data.title,
            user_type: 'Admin',
            comments: data.comments,
        })
        .then((response) => {
            console.log(response);
        })
        .catch((error) => {
            console.error(error);
        });
    await fetchData();
};

const listToDo = computed(() => items.value.filter((item) => item.status === 'todo'));
const listInProgress = computed(() => items.value.filter((item) => item.status === 'in_progress'));
const listDone = computed(() => items.value.filter((item) => item.status === 'done'));

const startDrag = (evt: any, item: TaskInterface) => {
    evt.dataTransfer.dropEffect = 'move';
    evt.dataTransfer.effectAllowed = 'move';
    evt.dataTransfer.setData('itemID', item.id);
};

const onDrop = (evt: any, status: string) => {
    const itemID = evt.dataTransfer.getData('itemID');
    const item = items.value.find((item) => item.id == itemID);

    if (!item) return;

    item.status = status;

    // I-uncomment kapag live API na
    /* api
      .post('/tasks/updateStatus', {
        id: item.id,
        status: item.status,
      })
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.error(error);
      }); */
};

const showTask = (item: TaskInterface) => {
    showModalUpdate.value = true;
    selectedTask.value = item;
};

const handleConfirm = (data: { title: string; name: string; description: string; storyPoints: number }) => {
    showModal.value = false;

    // Dummy local push para gumana agad habang walang backend
    items.value.push({
        id: Date.now(),
        name: data.name || `JIR-${Math.floor(115 + Math.random() * 80)}`,
        title: data.title,
        description: data.description,
        storyPoints: data.storyPoints || 3,
        status: 'todo',
        priority: 'Medium',
        dueDate: `${data.storyPoints || 3} pts`,
        assignee: 'AM',
    });

    /* const employeeId = authStore.getId();
    api
      .post('/tasks/create', {
        employee_id: employeeId,
        title: data.title,
        name: data.name,
        description: data.description,
        story_points: data.storyPoints,
        status: 'todo',
        user_type: 'Admin',
        sprint_id: sprintId,
      })
      .then((response) => {
        console.log('Task created successfully, ', response.data);
        fetchData();
      })
      .catch((error) => {
        console.error(error);
      }); */
};

const fetchData = async () => {
    let employeeId = authStore.getId();

    api
        .post('/tasks/getTasksBySprint', {
            employee_id: employeeId,
            sprint_id: sprintId,
        })
        .then((response) => {
            let res = response.data.tasks;

            items.value = res.map((task: TaskInterface) => ({
                id: task.id,
                name: task.name,
                title: task.title,
                storyPoints: task.storyPoints,
                description: task.description,
                status: task.status,
                comments: task.comments,
            }));
        })
        .catch((error) => {
            error = 'Error fetching data: ' + error.message;
            console.error('Error fetch data: ' + error);
        });
};
</script>