<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <NavBar />
            <div class="container">
                <h5>Dashboard</h5>
                <div class="container mb-2">
                    <div class="row gap-2">
                        <DashboardCard title="Total Project" :value="24" description="Increased from last month" />
                        <DashboardCard title="Incoming Project" :value="2" description="Increased from last month" />
                        <DashboardCard title="Running Project" :value="12" description="Increased from last month" />
                        <DashboardCard title="Ended Project" :value="10" description="Increased from last month" />
                    </div>
                </div>
                <div class="container mb-2">
                    <div class="row">
                        <div class="col-sm-8 rounded border p-5 bg-white">
                            <h5 class="card-title">Tasks</h5>
                            <canvas ref="lineChart"></canvas>
                        </div>
                        <div class="col-sm-4 rounded border p-5 bg-white">
                            <h5 class="card-title">Performance</h5>
                            <canvas ref="dougNutChart" class="w-full"></canvas>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import NavBar from '@/components/NavBar.vue';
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
import DashboardCard from '@/components/DashboardCard.vue';
// import { useAuthStore } from '@/stores/auth';
// import { onMounted } from 'vue';

// onMounted(() => {
//     getToken();
// });
// const authStore = useAuthStore();

// const getToken = () => {
//     console.log(authStore.token)
// }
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
onMounted(() => {
    setPieChart();
    setBarChart();
    setDoughNutChart();
    setLineChart();
});
</script>

<style scoped></style>