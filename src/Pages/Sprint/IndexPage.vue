<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Sprint</h5>
                    <button class="btn btn-dark" @click="showModal = true">+</button>
                </div>
            </div>
            <div class="d-flex flex-wrap gap-2 justify-content-center align-items-center">
                
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import SideBar from '@/components/SideBar.vue';

const showModal = ref(false); 

</script>