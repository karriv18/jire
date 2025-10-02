<template>
    <div class="container">
        <section class="vh-100 d-flex flex-column">
            <div class="row d-flex justify-content-center align-items-center h-100">
                <div class="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
                    <form class="d-flex flex-column w-100 ">
                        <BaseHeader header="Sign Up" />
                        <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                            <BaseInput type="name" v-model="name" placeholder="Name" label="Name"
                                :blur="() => { $v.name.$touch() }" />
                            <span v-if="$v.name.$error" class="text-danger ms-3">Name is required!</span>
                        </div>
                        <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                            <BaseInput type="email" v-model="email" placeholder="Email" label="Email"
                                :blur="() => { $v.email.$touch() }" />
                            <span v-if="$v.email.$error" class="text-danger ms-3">Email is required!</span>
                        </div>
                        <div class="d-flex flex-column justify-content-start align-items-start mb-3">
                            <BaseInput type="password" v-model="password" placeholder="Password" label="Password"
                                :blur="() => { $v.password.$touch() }" />
                            <span v-if="$v.password.$error" class="text-danger ms-3">Password is required!</span>
                        </div>
                        <button type="button" @click="createAnAccount" class="btn text-light bg-dark">Sign Up</button>
                        <div class="text-center text-lg-start mt-4 pt-2">
                            <p class="small fw-bold mt-2 pt-1 mb-0">Already have an account?
                                <button class="btn" @click="goToLogin">
                                    Login
                                </button>
                            </p>
                        </div>
                    </form>
                </div>
                <div class="col-md-9 col-lg-6 col-xl-5">
                    <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
                        class="img-fluid" alt="Sample image">
                </div>
            </div>
        </section>
    </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import useVuelidate from '@vuelidate/core';
import { required } from '@vuelidate/validators';
import BaseHeader from '@/components/common/BaseHeader.vue';
import BaseInput from '@/components/common/BaseInput.vue';
import axios from 'axios';

const name = ref("");
const email = ref("");
const position = "admin";
const password = ref("");
const router = useRouter();

const rules = computed(() => ({
    name: { required },
    email: { required },
    password: { required }
}));

const $v = useVuelidate(rules, { name, email, password });

const createAnAccount = async () => {
    try {
        const isValid = await $v.value.$validate();

        const apiUrl = "http://127.0.0.1:8000/api/auth/signup";

        if (!isValid) {
            return;
        }
        await axios.post(apiUrl, {
            name: name.value,
            email: email.value,
            position,
            password: password.value,
        });

        router.push('/login');
    }
    catch (e) {
        console.error(e);
    }
}

const goToLogin = () => {
    router.push('/login');
}
</script>
<style></style>