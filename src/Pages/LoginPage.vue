<template>
    <div class="container bg-white">
        <section class="vh-100 d-flex flex-column">
            <div class="row d-flex justify-content-center align-items-center h-100">
                <div class="col-md-9 col-lg-6 col-xl-5">
                    <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw1.webp"
                        class="img-fluid" alt="Sample image">
                </div>
                <div class="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
                    <form class="d-flex flex-column w-100">
                        <BaseHeader header="Login" />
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
                        <div class="d-flex align-items-center justify-content-between mb-3 pb-1">
                            <div>
                                <input class="form-check-input me-2" type="checkbox" value="" id="form2Example3" />
                                <label class="form-check-label" for="form2Example3">
                                    Remember me
                                </label>
                            </div>
                            <a href="#!" class="text-body">Forgot password?</a>
                        </div>
                        <button type="button" @click="submitForm" class="btn text-light bg-dark">Login</button>
                        <div class="text-center text-lg-start mt-4 pt-2">
                            <p class="small fw-bold mt-2 pt-1 mb-0">Don't have an account?
                                <button type="button" class="btn" @click="goToSignUp">
                                    Register
                                </button>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useVuelidate } from '@vuelidate/core';
import { required } from '@vuelidate/validators';
import BaseInput from '../components/common/BaseInput.vue';
import BaseHeader from '../components/common/BaseHeader.vue';
import api from '@/plugins/api';
// import axios from 'axios';
// import { useAuthStore } from '@/stores/auth';
const email = ref("");
const password = ref("");
const router = useRouter();
// const authStore = useAuthStore();

const rules = computed(() => ({
    email: { required },
    password: { required },
}));

const $v = useVuelidate(rules, { email, password })

const submitForm = async () => {
    try {
        const isValid = await $v.value.$validate();

        if (!isValid) {
            return;
        }

        // const apiUrl = "http://127.0.0.1:8000/api/auth/login";

        // const { data } = await axios.post(apiUrl, {
        //     email: email.value,
        //     password: password.value
        // });
        const {data} = await api.post('/auth/login', {
            email: email.value,
            password: password.value,
        })

        //api.defaults.headers.common['Authorization'] = `Bearer {}`
        // authStore.setUser(data);
        // authStore.setToken(data.access_token);

        api.defaults.headers.common['Authorization'] = `Bearer ${data.access_token}`;
        console.log(data)
        router.push('/dashboard');
        return;
    }
    catch (e) {
        console.log(e)
    }
}

const goToSignUp = () => {
    router.push('/signup');
}
</script>
<style></style>