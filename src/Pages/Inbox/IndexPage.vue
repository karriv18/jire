<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Inbox</h5>
                </div>
            </div>
            <div v-if="!listOfNotification.length" class="d-flex flex-row align-items-center justify-content-center">
                <p>No Notifications yet.</p>
            </div>
            <div v-if="listOfNotification.length > 0"
                class="notification-container  d-flex flex-wrap gap-2 justify-content-center align-items-center bg-body-tertiary p-2 container rounded border border-black">
                <InboxCard v-for="notification in listOfNotification" :key="notification.id"
                    :notification="notification" @click="markAsRead(notification.id)" />
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import InboxCard from '@/components/inbox/InboxCard.vue';
import { onMounted, ref, computed } from 'vue';
import api from '@/plugins/api';
import { useAuthStore } from '@/stores/auth';

interface NotificationInterface {
    id: string;
    project_id?: number;
    data: string;
    message?: string;
}

onMounted(() => {
    fetchAllNotification();
})

let items = ref<NotificationInterface[]>([])

let listOfNotification = computed(() => {
    return items.value
})

const authStore = useAuthStore();
const fetchAllNotification = async () => {
    try {
        const employeeId = authStore.getId();
        const res = await api.get(`/notifications/getNotification/${employeeId}`);
        const data = res.data.notifications;

        items.value = data.map((notification: NotificationInterface) => {
            console.log(notification)
            return {
                id: notification.id,
                project_id: notification.project_id,
                message: JSON.parse(notification.data).message
            }
        })
    }
    catch (error) {
        console.error(error)
    }
}

const markAsRead = async (id: string) => {
    try {
        const response = api.put('/notifications/markAsRead', {
            id: id,
            read_at: '2025-01-01'
        });

        console.log(response)
        fetchAllNotification();
    }
    catch (error) {
        console.error(error)
    }
}

</script>
<style scoped>
.notification-container {
    max-height: 80vh;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 0.5rem;
}

.notifications-container::-webkit-scrollbar {
    width: 6px;
}

.notifications-container::-webkit-scrollbar-thumb {
    background-color: #ccc;
    border-radius: 3px;
}
</style>