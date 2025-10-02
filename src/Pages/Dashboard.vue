<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1">
            <NavBar />
            <div class="d-flex flex-row align-items-center justify-content-center p-3 gap-2 w-100">
                <DashboardCard title="Total Project" :value="24" description="Increased from last month" />
                <DashboardCard title="Incoming Project" :value="2" description="Increased from last month" />
                <DashboardCard title="Running Project" :value="12" description="Increased from last month" />
                <DashboardCard title="Ended Project" :value="10" description="Increased from last month" />
            </div>
        </div>

    </div>
</template>
<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import NavBar from '@/components/NavBar.vue';
import DashboardCard from '@/components/DashboardCard.vue';
import { useAuthStore } from '@/stores/auth';
import { onMounted } from 'vue';

onMounted(() => {
    getToken();
});
const authStore = useAuthStore();

const getToken = () => {
    console.log(authStore.token)
}



</script>
<style scoped>
</style>