<template>
    <div class="container d-flex flex-column justify-content-center align-items-center vh-100">
        <form class="d-flex flex-column w-30 shadow p-3 mb-5 bg-white rounded">
            <div class="d-flex flex-column align-items-center">
                <h2 class="fw-bold">Sign Up</h2>
            </div>
            <div data-mdb-input-init class="d-flex flex-column align-items-start mb-4">
                <label for="name">Name</label>
                <input @blur="validateEmail" type="text" id="name" class="form-control" placeholder="ex: John"
                    v-model="name" />
                <label for="email">Email address</label>
                <input type="email" id="email" class="form-control" placeholder="ex: john@example.com"
                    v-model="email" />
                <label for="password">Password</label>
                <input type="password" id="password" class="form-control" placeholder="******" v-model="password" />
            </div>

            <div class="row mb-2">
                <div class="col d-flex flex-column align-items-center justify-content-center">
                    <p>Already have an account? <a href="/login">Sign In</a></p>
                </div>
            </div>
            <!-- Submit button -->
            <button type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4"
                @click="createAnAccount">Sign Up</button>
        </form>
    </div>
</template>
<script>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

export default {
    name: 'SignUpPage',
    setup() {
        const name = ref("");
        const email = ref("");
        const password = ref("");
        const router = useRouter();
        const errors = reactive({});

        const validateEmail = () => {
            if (!email.value) {
                console.log(email.value)
                errors.email = 'Email is required.';
            }
            return errors.email;
        }

        const createAnAccount = async () => {
            try {
                if (validateEmail() != null || validateEmail() == "") {
                    return;
                }
                const apiUrl = "http://localhost:5000/api/users/sign-up";

                const { data } = await axios.post(apiUrl, {
                    name: name.value,
                    email: email.value,
                    password: password.value,
                });

                if (data != null) {
                    console.log(data);
                    router.push('/login');
                }
            }
            catch (e) {
                console.error(e);
            }
        }

        return { name, email, password, createAnAccount }
    }
}
</script>
<style></style>