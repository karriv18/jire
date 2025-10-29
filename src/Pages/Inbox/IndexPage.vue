<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Inbox</h5>
                </div>
            </div>
            <div class="d-flex flex-wrap gap-2 justify-content-center align-items-center">
                <InboxCard />
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import InboxCard from '@/components/inbox/InboxCard.vue';
</script>