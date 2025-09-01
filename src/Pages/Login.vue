<template>
    <div class="container d-flex flex-column justify-content-center align-items-center vh-100">
        <form class="d-flex flex-column w-30 shadow p-3 mb-5 bg-white rounded">
            <!-- Email input -->
            <div class="d-flex flex-column align-items-center">
                <h2 class="fw-bold">Log In</h2>
            </div>
            <div data-mdb-input-init class="d-flex flex-column align-items-start mb-4">
                <label for="email">Email</label>
                <input type="email" id="email" class="form-control" placeholder="ex: john@example.com"
                    v-model="email" />
                <label for="password">Password</label>
                <input type="password" id="password" class="form-control" placeholder="******" v-model="password" />
            </div>

            <!-- 2 column grid layout for inline styling -->
            <div class="row mb-2">
                <div class="col d-flex justify-content-center">
                    <!-- Checkbox -->
                    <div class="w-100 form-check">
                        <input class="form-check-input" type="checkbox" value="" id="form2Example31" />
                        <label class="form-check-label" for="form2Example31"> Remember me </label>
                    </div>
                </div>
                <div class="col">
                    <!-- Simple link -->
                    <a href="#!">Forgot password?</a>
                </div>
            </div>

            <!-- Submit button -->
            <button type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4"
                @click="goToDashboard">Sign In</button>
            <!-- Register buttons -->
            <div class="text-center">
                <p>Not a member? <a href="/signup">Register</a></p>
            </div>
        </form>
    </div>
</template>
<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
import { useAuthStore } from '@/stores/auth';

export default {
    name: 'LoginPage',
    setup() {
        const email = ref("");
        const password = ref("");
        const router = useRouter();
        const authStore = useAuthStore();
        const goToDashboard = async () => {
            try {
                const apiUrl = "http://localhost:5000/api/auth/login";

                const { data } = await axios.post(apiUrl, {
                    email: email.value,
                    password: password.value
                });
                console.log(data)
                if (data.data?.token) {
                    authStore.setUser(data);
                    authStore.setToken(data);
                }
                router.push('/task');
            }
            catch (e) {
                console.error(e)
            }
        }

        return { email, password, goToDashboard }
    }

}

</script>

<style scoped></style>