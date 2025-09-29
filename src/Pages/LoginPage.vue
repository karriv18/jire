<template>
    <div class="container d-flex flex-column justify-content-center align-items-center vh-100">
        <form class="d-flex flex-column w-30 shadow p-3 mb-5 bg-white rounded">
            <div class="d-flex flex-column align-items-center">
                <h2 class="fw-bold">Log In</h2>
            </div>
            <div data-mdb-input-init class="d-flex flex-column align-items-start mb-4">

                <!-- <label for="email">Email</label>
                <input type="email" id="email" class="form-control" placeholder="ex: john@example.com" v-model="email"
                    @blur="$v.email.$touch()" />
                <span v-if="$v.email.$error" class="text-danger">Email is required</span> -->
                <BaseInput type="email" v-model="email" placeholder="Email" label="Email" />
                <BaseInput type="password" v-model="password" placeholder="Password" label="Password" />

                <!-- <label for="password" class="mt-2">Password</label>
                <input type="password" id="password" class="form-control" placeholder="******" v-model="password"
                    @blur="$v.password.$touch()" />
                <span v-if="$v.password.$error" class="text-danger">Password is required</span> -->

            </div>
            <div class="row mb-2">
                <div class="col d-flex justify-content-center">
                    <div class="w-100 form-check">
                        <input class="form-check-input" type="checkbox" value="" id="form2Example31" />
                        <label class="form-check-label" for="form2Example31">Remember me</label>
                    </div>
                </div>
                <div class="col">
                    <a href="#!">Forgot password?</a>
                </div>
            </div>

            <button type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4"
                @click="submitForm">Sign In</button>
            <div class="text-center">
                <p>Not a member? <a href="/signup">Register</a></p>
            </div>
        </form>
    </div>
</template>
<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useVuelidate } from '@vuelidate/core';
import { required } from '@vuelidate/validators';
import BaseInput from '@/components/common/BaseInput.vue';
import axios from 'axios';
import { useAuthStore } from '@/stores/auth';

const email = ref("");
const password = ref("");
const router = useRouter();
const authStore = useAuthStore();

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

        const apiUrl = "http://127.0.0.1:8000/api/auth/login";

        const { data } = await axios.post(apiUrl, {
            email: email.value,
            password: password.value
        });

        authStore.setUser(data);
        authStore.setToken(data.access_token);

        axios.defaults.headers.common['Authorization'] = `Bearer ${data.access_token}`;

        router.push('/task');
        return;
    }
    catch (e) {
        console.log(e)
    }

}

</script>

<style scoped></style>