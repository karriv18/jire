<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="d-flex flex-row gap-2 align-items-start justify-content-start h-100">
            <div class="container">
                <form>
                    <h1>Create Task</h1>
                    <div class="d-flex flex-column form-group gap-2">
                        <label for="title">Title</label>
                        <input type="text" class="form-control" id="title" placeholder="ex: Errand" v-model="title"
                            @blur="$v.title.$touch()" />
                        <span v-if="$v.title.$error" class="text-danger">Title is required</span>
                        <label for="description">Task Description</label>
                        <textarea class="form-control" rows="4" id="description"
                            @blur="$v.description.$touch()" v-model="description"></textarea>
                        <span v-if="$v.description.$error" class="text-danger">Title is required</span>
                        <button type="button" class="border-0" @click="createTask">Add task</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

</template>
<script setup>
import { ref, computed } from 'vue';
import SideBar from '@/components/SideBar.vue';
import useVuelidate from '@vuelidate/core';
import { required } from '@vuelidate/validators';
import { useAuthStore } from '@/stores/auth';
import api from '@/plugins/api';

const authStore = useAuthStore();

const title = ref("");
const description = ref("");

const rules = computed(() => ({
    title: { required },
    description: { required },
}))

const $v = useVuelidate(rules, { title, description })

const createTask = async () => {
    try {
        const isValid = await $v.value.$validate();

        if (!isValid) {
            return;
        }

        api.post('/tasks/create', {
            name: title.value,
            description: description.value,
            status: 'todo',
            user_type: authStore.user.position,
            employee_id: authStore.user.id,
        })
            .then(response => {
                console.log(response);
            })
            .catch(error => {
                console.error(error);
            })
    }
    catch (e) {
        console.error(e);
    }
}
</script>