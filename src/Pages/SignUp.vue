<template>
    <div class="container d-flex flex-column justify-content-center align-items-center vh-100">
        <form class="d-flex flex-column w-30 shadow p-3 mb-5 bg-white rounded">
            <div class="d-flex flex-column align-items-center">
                <h2 class="fw-bold">Sign Up</h2>
            </div>
            <div data-mdb-input-init class="d-flex flex-column align-items-start mb-4">
                <label for="name">Name</label>
                <input type="text" id="name" class="form-control" placeholder="ex: John" v-model="name"
                    @blur="$v.name.$touch()" />
                <span v-if="$v.name.$error" class="text-danger">Name is required</span>
                <label for="email">Email address</label>
                <input type="email" id="email" class="form-control" placeholder="ex: john@example.com" v-model="email"
                    @blur="$v.email.$touch()" />
                <span v-if="$v.email.$error" class="text-danger">Email is required</span>
                <label for="password">Password</label>
                <input type="password" id="password" class="form-control" placeholder="******" v-model="password"
                    @blur="$v.password.$touch()" />
                <span v-if="$v.password.$error" class="text-danger">Password is required</span>
            </div>
            <div class="row mb-2">
                <div class="col d-flex flex-column align-items-center justify-content-center">
                    <p>Already have an account? <a href="/login">Sign In</a></p>
                </div>
            </div>
            <button type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4"
                @click="createAnAccount">Sign Up</button>
        </form>
    </div>
</template>
<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import useVuelidate from '@vuelidate/core';
import { required } from '@vuelidate/validators';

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

        const apiUrl = "http://127.0.0.1:5000/api/auth/signup";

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
</script>
<style></style>