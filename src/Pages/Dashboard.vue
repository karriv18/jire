<template>
    <div class="min-h-screen flex flex-row bg-[#F7F8FC] text-[#191B23]">
        <SideBar />

        <div class="flex-1 p-6">
            <div class="container mx-auto flex flex-col gap-4">
                <!-- Header -->
                <div class="flex justify-between items-center pb-3 border-b border-[#D5D8E4]">
                    <div>
                        <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">Dashboard</h5>
                        <p class="text-xs text-[#434655] mt-0.5 mb-0">
                            Workspace overview across active projects and sprints
                        </p>
                    </div>
                </div>

                <!-- Compact KPI Cards Row -->
                <section aria-label="Key metrics"
                    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
                    <article
                        class="bg-white border border-[#D5D8E4] rounded-lg px-4 py-3 flex flex-col justify-between gap-1.5">
                        <header class="flex items-center justify-between gap-2">
                            <span class="text-xs font-medium text-[#434655]">Total projects</span>
                            <span class="material-symbols-outlined text-[16px] text-[#737686]"
                                aria-hidden="true">folder_open</span>
                        </header>
                        <div class="flex items-baseline justify-between gap-2">
                            <p class="text-2xl font-semibold text-[#191B23] tabular-nums m-0">{{ metrics.totalProjects
                                }}</p>
                            <span
                                class="inline-flex items-center px-1.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-[11px] font-medium tabular-nums">
                                +3 this mo
                            </span>
                        </div>
                    </article>

                    <article
                        class="bg-white border border-[#D5D8E4] rounded-lg px-4 py-3 flex flex-col justify-between gap-1.5">
                        <header class="flex items-center justify-between gap-2">
                            <span class="text-xs font-medium text-[#434655]">Active sprints</span>
                            <span class="material-symbols-outlined text-[16px] text-[#737686]"
                                aria-hidden="true">sprint</span>
                        </header>
                        <div class="flex items-baseline justify-between gap-2">
                            <p class="text-2xl font-semibold text-[#191B23] tabular-nums m-0">{{ metrics.activeSprints
                                }}</p>
                            <span class="text-[11px] font-medium text-[#434655] tabular-nums">4 ending Fri</span>
                        </div>
                    </article>

                    <article
                        class="bg-white border border-[#D5D8E4] rounded-lg px-4 py-3 flex flex-col justify-between gap-1.5">
                        <header class="flex items-center justify-between gap-2">
                            <span class="text-xs font-medium text-[#434655]">Total tasks</span>
                            <span class="material-symbols-outlined text-[16px] text-[#737686]"
                                aria-hidden="true">task_alt</span>
                        </header>
                        <div class="flex items-baseline justify-between gap-2">
                            <p class="text-2xl font-semibold text-[#191B23] tabular-nums m-0">{{ metrics.totalTasks }}
                            </p>
                            <span
                                class="inline-flex items-center px-1.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-[11px] font-medium tabular-nums">
                                +18%
                            </span>
                        </div>
                    </article>

                    <article
                        class="bg-white border border-[#D5D8E4] rounded-lg px-4 py-3 flex flex-col justify-between gap-1.5">
                        <header class="flex items-center justify-between gap-2">
                            <span class="text-xs font-medium text-[#434655]">Team members</span>
                            <span class="material-symbols-outlined text-[16px] text-[#737686]"
                                aria-hidden="true">group</span>
                        </header>
                        <div class="flex items-baseline justify-between gap-2">
                            <p class="text-2xl font-semibold text-[#191B23] tabular-nums m-0">{{ metrics.teamMembers }}
                            </p>
                            <span class="text-[11px] font-medium text-[#434655] tabular-nums">2 pending</span>
                        </div>
                    </article>
                </section>

                <!-- Charts Row -->
                <section aria-label="Task analytics" class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
                    <!-- Tasks Area Chart -->
                    <article
                        class="lg:col-span-8 bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col justify-between gap-3">
                        <header class="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h2 class="text-base font-semibold text-[#191B23] m-0">Tasks</h2>
                                <p class="text-xs text-[#434655] mt-0.5 mb-0">Weekly completion vs. pending backlog</p>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="inline-flex items-center gap-1.5 text-xs font-medium text-[#434655]">
                                    <span class="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                                    <span>Completed Tasks</span>
                                </span>
                                <span class="inline-flex items-center gap-1.5 text-xs font-medium text-[#434655]">
                                    <span class="w-2 h-2 rounded-full bg-[#F97316]"></span>
                                    <span>Pending Tasks</span>
                                </span>
                            </div>
                        </header>

                        <div class="w-full">
                            <svg viewBox="0 0 680 250" class="w-full h-auto overflow-visible" role="img"
                                aria-label="Weekly completed and pending tasks line chart">
                                <defs>
                                    <linearGradient id="gradCompleted" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#2563EB" stop-opacity="0.22" />
                                        <stop offset="100%" stop-color="#2563EB" stop-opacity="0.01" />
                                    </linearGradient>
                                    <linearGradient id="gradPending" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#F97316" stop-opacity="0.18" />
                                        <stop offset="100%" stop-color="#F97316" stop-opacity="0.01" />
                                    </linearGradient>
                                </defs>

                                <!-- Horizontal Grid Lines -->
                                <g stroke="#E1E2ED" stroke-width="1">
                                    <line x1="40" y1="15" x2="660" y2="15" />
                                    <line x1="40" y1="65" x2="660" y2="65" />
                                    <line x1="40" y1="115" x2="660" y2="115" />
                                    <line x1="40" y1="165" x2="660" y2="165" />
                                    <line x1="40" y1="215" x2="660" y2="215" />
                                </g>

                                <!-- Y-Axis Labels -->
                                <g fill="#737686" font-family="Instrument Sans, sans-serif" font-size="11"
                                    text-anchor="end">
                                    <text x="30" y="19">45</text>
                                    <text x="30" y="69">35</text>
                                    <text x="30" y="119">25</text>
                                    <text x="30" y="169">15</text>
                                    <text x="30" y="219">5</text>
                                </g>

                                <!-- Pending Area & Line -->
                                <path
                                    d="M 55 140 C 100 140, 120 165, 155 165 C 195 165, 220 130, 255 130 C 295 130, 320 150, 355 150 C 395 150, 420 180, 455 180 C 495 180, 520 190, 555 190 C 595 190, 620 200, 650 200 L 650 215 L 55 215 Z"
                                    fill="url(#gradPending)" />
                                <path
                                    d="M 55 140 C 100 140, 120 165, 155 165 C 195 165, 220 130, 255 130 C 295 130, 320 150, 355 150 C 395 150, 420 180, 455 180 C 495 180, 520 190, 555 190 C 595 190, 620 200, 650 200"
                                    fill="none" stroke="#F97316" stroke-width="2" stroke-linecap="round" />

                                <!-- Completed Area & Line -->
                                <path
                                    d="M 55 180 C 100 180, 120 145, 155 145 C 195 145, 220 165, 255 165 C 295 165, 320 115, 355 115 C 395 115, 420 150, 455 150 C 495 150, 520 90, 555 90 C 595 90, 620 25, 650 25 L 650 215 L 55 215 Z"
                                    fill="url(#gradCompleted)" />
                                <path
                                    d="M 55 180 C 100 180, 120 145, 155 145 C 195 145, 220 165, 255 165 C 295 165, 320 115, 355 115 C 395 115, 420 150, 455 150 C 495 150, 520 90, 555 90 C 595 90, 620 25, 650 25"
                                    fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" />

                                <!-- Data Points -->
                                <g fill="#FFFFFF" stroke-width="2">
                                    <circle cx="55" cy="180" r="3.5" stroke="#2563EB" />
                                    <circle cx="155" cy="145" r="3.5" stroke="#2563EB" />
                                    <circle cx="255" cy="165" r="3.5" stroke="#2563EB" />
                                    <circle cx="355" cy="115" r="3.5" stroke="#2563EB" />
                                    <circle cx="455" cy="150" r="3.5" stroke="#2563EB" />
                                    <circle cx="555" cy="90" r="3.5" stroke="#2563EB" />
                                    <circle cx="650" cy="25" r="3.5" stroke="#2563EB" />

                                    <circle cx="55" cy="140" r="3.5" stroke="#F97316" />
                                    <circle cx="155" cy="165" r="3.5" stroke="#F97316" />
                                    <circle cx="255" cy="130" r="3.5" stroke="#F97316" />
                                    <circle cx="355" cy="150" r="3.5" stroke="#F97316" />
                                    <circle cx="455" cy="180" r="3.5" stroke="#F97316" />
                                    <circle cx="555" cy="190" r="3.5" stroke="#F97316" />
                                    <circle cx="650" cy="200" r="3.5" stroke="#F97316" />
                                </g>

                                <!-- X-Axis Labels -->
                                <g fill="#737686" font-family="Instrument Sans, sans-serif" font-size="11"
                                    text-anchor="middle">
                                    <text x="55" y="236">Mon</text>
                                    <text x="155" y="236">Tue</text>
                                    <text x="255" y="236">Wed</text>
                                    <text x="355" y="236">Thu</text>
                                    <text x="455" y="236">Fri</text>
                                    <text x="555" y="236">Sat</text>
                                    <text x="650" y="236">Sun</text>
                                </g>
                            </svg>
                        </div>
                    </article>

                    <!-- Performance Donut Chart -->
                    <article
                        class="lg:col-span-4 bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col justify-between gap-3">
                        <header>
                            <h2 class="text-base font-semibold text-[#191B23] m-0">Performance</h2>
                            <p class="text-xs text-[#434655] mt-0.5 mb-0">Task distribution by status</p>
                        </header>

                        <div class="flex items-center justify-center py-1">
                            <div class="relative w-40 h-40 flex items-center justify-center">
                                <svg viewBox="0 0 180 180" class="w-full h-full -rotate-90" role="img"
                                    aria-label="Task distribution donut chart: 28% Todo, 44% In Progress, 28% Done">
                                    <circle cx="90" cy="90" r="68" fill="none" stroke="#06B6D4" stroke-width="24"
                                        stroke-dasharray="119.6 427.25" stroke-dashoffset="0" />
                                    <circle cx="90" cy="90" r="68" fill="none" stroke="#F97316" stroke-width="24"
                                        stroke-dasharray="188.0 427.25" stroke-dashoffset="-121.6" />
                                    <circle cx="90" cy="90" r="68" fill="none" stroke="#64748B" stroke-width="24"
                                        stroke-dasharray="117.6 427.25" stroke-dashoffset="-311.6" />
                                </svg>
                                <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
                                    <span class="text-xl font-semibold text-[#191B23] tabular-nums">{{
                                        metrics.totalTasks }}</span>
                                    <span class="text-[11px] font-medium text-[#434655]">Total tasks</span>
                                </div>
                            </div>
                        </div>

                        <footer class="grid grid-cols-3 gap-2 pt-2.5 border-t border-[#D5D8E4]">
                            <div class="flex flex-col">
                                <span class="inline-flex items-center gap-1 text-[11px] font-medium text-[#434655]">
                                    <span class="w-2 h-2 rounded-full bg-[#06B6D4]"></span>
                                    <span>Todo</span>
                                </span>
                                <span class="text-sm font-semibold text-[#191B23] tabular-nums pl-3">{{ performance.todo
                                    }}%</span>
                            </div>
                            <div class="flex flex-col">
                                <span class="inline-flex items-center gap-1 text-[11px] font-medium text-[#434655]">
                                    <span class="w-2 h-2 rounded-full bg-[#F97316]"></span>
                                    <span>Active</span>
                                </span>
                                <span class="text-sm font-semibold text-[#191B23] tabular-nums pl-3">{{
                                    performance.active }}%</span>
                            </div>
                            <div class="flex flex-col">
                                <span class="inline-flex items-center gap-1 text-[11px] font-medium text-[#434655]">
                                    <span class="w-2 h-2 rounded-full bg-[#64748B]"></span>
                                    <span>Done</span>
                                </span>
                                <span class="text-sm font-semibold text-[#191B23] tabular-nums pl-3">{{ performance.done
                                    }}%</span>
                            </div>
                        </footer>
                    </article>
                </section>
            </div>
        </div>

    </div>
</template>

<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import { ref } from 'vue';
/* 
interface ProjectFormData {
    name: string;
    description: string;
    title: string;
    start_date?: Date;
    expiration_date?: Date;
}
 */

const metrics = ref({
    totalProjects: 24,
    activeSprints: 12,
    totalTasks: 156,
    teamMembers: 18,
});

const performance = ref({
    todo: 28,
    active: 44,
    done: 28,
});

/* const handleConfirm = (data: ProjectFormData) => {
    console.log('Dummy project created:', data);
    metrics.value.totalProjects += 1;
    showModal.value = false;
};

const handleClose = () => {
    showModal.value = false;
}; */
</script>
<!-- <script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import NavBar from '@/components/NavBar.vue';
import api from '@/plugins/api';

import { ref, onMounted } from "vue";
import {
    Chart,
    BarController,
    BarElement,
    PointElement,
    LineController,
    LineElement,
    PieController,
    CategoryScale,
    LinearScale,
    ArcElement,
    Tooltip,
    Legend,
    Title
} from "chart.js";
import DashboardCard from '@/components/DashBoardCard.vue';
import { useAuthStore } from '@/stores/auth';
import { useDashboardStore } from '@/stores/dashboard';
import router from '@/router';

onMounted(() => {
    getToken();
    setPieChart();
    setBarChart();
    setDoughNutChart();
    setLineChart();
    getDashboardTotal();
});

const authStore = useAuthStore();
const dashboardStore = useDashboardStore(); 

const getToken = async () => {
    console.log(authStore.getAccessToken())
    console.log(authStore.getRefreshToken())

    console.log(authStore.getId())
    console.log(dashboardStore.widgets);
    if (!authStore.getAccessToken() || !authStore.getRefreshToken()){ 
        router.push('/');
    }
}

let totalProjects = ref(0);
let totalUsers = ref(0);
let totalSprints = ref(0);
let totalTasks = ref(0);
let todo = ref(0);
let in_progress = ref(0);
let done = ref(0);

Chart.register(PieController, ArcElement, Tooltip, Legend, Title, BarController, BarElement, LineController, LineElement, LinearScale, CategoryScale, PointElement);

const pieChart = ref<HTMLCanvasElement | null>(null);

const barChart = ref<HTMLCanvasElement | null>(null);

const dougNutChart = ref<HTMLCanvasElement | null>(null);

const lineChart = ref<HTMLCanvasElement | null>(null);

const setPieChart = () => {
    const ctx = pieChart?.value?.getContext("2d");

    if (!pieChart.value) return;

    new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Todo", "In Progress", "Done"],
            datasets: [
                {
                    label: "Sample Data",
                    data: [todo.value, in_progress.value, done.value],
                    backgroundColor: [
                        "#0dcaf0", // Bootstrap cyan
                        "#fd7e14", // Bootstrap orange
                        "#6c757d", // Bootstrap gray
                    ],
                    hoverBackgroundColor: [
                        "#31d2f2",
                        "#ff9f40",
                        "#adb5bd",
                    ],
                    borderWidth: 1,
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        color: "#212529", // Bootstrap text color
                    },
                },
                title: {
                    display: true,
                    color: "#212529",
                    font: { size: 16 },
                },
            },
        },
    })
}

const setBarChart = () => {
    const ctx = barChart?.value?.getContext("2d");

    if (!barChart.value) return;

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Todo", "In Progress", "Done"],
            datasets: [
                {
                    label: "Sample Data",
                    data: [todo.value, in_progress.value, done.value],
                    backgroundColor: [
                        "#0dcaf0", // Bootstrap cyan
                        "#fd7e14", // Bootstrap orange
                        "#6c757d", // Bootstrap gray
                    ],
                    hoverBackgroundColor: [
                        "#31d2f2",
                        "#ff9f40",
                        "#adb5bd",
                    ],
                    borderWidth: 1,
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        color: "#212529", // Bootstrap text color
                    },
                },
                title: {
                    display: true,
                    color: "#212529",
                    font: { size: 16 },
                },
            },
        },
    })
}

const setDoughNutChart = () => {
    const ctx = dougNutChart?.value?.getContext("2d");

    if (!dougNutChart.value) return;

    new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Todo", "In Progress", "Done"],
            datasets: [
                {
                    label: "Sample Data",
                    data: [540, 325, 702],
                    backgroundColor: [
                        "#0dcaf0", // Bootstrap cyan
                        "#fd7e14", // Bootstrap orange
                        "#6c757d", // Bootstrap gray
                    ],
                    hoverBackgroundColor: [
                        "#31d2f2",
                        "#ff9f40",
                        "#adb5bd",
                    ],
                    borderWidth: 1,
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        color: "#212529", // Bootstrap text color
                    },
                },
                title: {
                    display: true,
                    color: "#212529",
                    font: { size: 16 },
                },
            },
        },
    })
}

const setLineChart = () => {
    const ctx = lineChart?.value?.getContext("2d");

    if (!lineChart.value) return;

    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Todo", "In Progress", "Done", "Outgoing"],
            datasets: [
                {
                    label: "Sample Data",
                    data: [540, 325, 702, 100],
                    backgroundColor: [
                        "#0dcaf0", // Bootstrap cyan
                        "#fd7e14", // Bootstrap orange
                        "#6c757d", // Bootstrap gray
                        "#6c757a", // Bootstrap gray
                    ],
                    hoverBackgroundColor: [
                        "#31d2f2",
                        "#ff9f40",
                        "#adb5bd",
                        "#6c7578", // Bootstrap gray

                    ],
                    borderWidth: 1,
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        color: "#212529", // Bootstrap text color
                    },
                },
                title: {
                    display: true,
                    color: "#212529",
                    font: { size: 16 },
                },
            },
        },
    })
}


const getDashboardTotal = async () => {
    try {
        const res = await api.get('/dashboard/index');
        const data = res.data;

        totalProjects.value = data.projects.totalProjects;
        todo.value = data.projects.todo;
        done.value = data.projects.done;
        in_progress.value = data.projects.in_progress;

        totalUsers.value = data.users;
        totalSprints.value = data.sprints;
        totalTasks.value = data.tasks;

        return res.data;
    }
    catch (err) {
        console.error(err)
    }

}
</script>
 -->


<!-- <script setup lang="ts">
import { ref, onMounted } from "vue";
import { Chart, registerables } from "chart.js";

import SideBar from "@/components/SideBar.vue";
import NavBar from "@/components/NavBar.vue";
import DashboardCard from "@/components/DashBoardCard.vue";

Chart.register(...registerables);

// Dummy dashboard totals
const totalProjects = ref(24);
const totalUsers = ref(18);
const totalSprints = ref(12);
const totalTasks = ref(156);

// Dummy task statuses
const todo = ref(45);
const in_progress = ref(68);
const done = ref(43);

// Chart references
const dougNutChart = ref<HTMLCanvasElement | null>(null);
const lineChart = ref<HTMLCanvasElement | null>(null);

let doughnutInstance: Chart | null = null;
let lineInstance: Chart | null = null;

onMounted(() => {
    setDoughNutChart();
    setLineChart();
});

const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            position: "bottom" as const,
            labels: {
                usePointStyle: true,
                color: "#212529",
            },
        },
    },
};

// Doughnut Chart
const setDoughNutChart = () => {
    if (!dougNutChart.value) return;

    doughnutInstance?.destroy();

    doughnutInstance = new Chart(dougNutChart.value, {
        type: "doughnut",
        data: {
            labels: ["Todo", "In Progress", "Done"],
            datasets: [{
                label: "Tasks",
                data: [
                    todo.value,
                    in_progress.value,
                    done.value,
                ],
                backgroundColor: [
                    "#0dcaf0",
                    "#fd7e14",
                    "#6c757d",
                ],
                borderWidth: 1,
            }],
        },
        options: chartOptions,
    });
};

// Line Chart
const setLineChart = () => {
    if (!lineChart.value) return;

    lineInstance?.destroy();

    lineInstance = new Chart(lineChart.value, {
        type: "line",
        data: {
            labels: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ],
            datasets: [
                {
                    label: "Completed Tasks",
                    data: [12, 19, 15, 25, 18, 30, 43],
                    borderColor: "#0d6efd",
                    backgroundColor: "rgba(13, 110, 253, 0.15)",
                    fill: true,
                    tension: 0.4,
                },
                {
                    label: "Pending Tasks",
                    data: [20, 15, 22, 18, 12, 10, 8],
                    borderColor: "#fd7e14",
                    backgroundColor: "rgba(253, 126, 20, 0.1)",
                    fill: true,
                    tension: 0.4,
                },
            ],
        },
        options: chartOptions,
    });
};
</script> -->
