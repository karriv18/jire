<template>
    <div class="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#F7F8FC] text-[#191B23]">
        <!-- Left Illustration Panel -->
        <aside
            class="bg-[#181B22] text-[#F0F2F8] p-6 lg:p-10 flex flex-col justify-center gap-6 border-b lg:border-b-0 lg:border-r border-[#2A2E3B]">
            <div class="flex flex-col gap-4 max-w-md mx-auto w-full">
                <div class="w-full rounded-lg overflow-hidden border border-[#2A2E3B] bg-[#242834] p-2">
                    <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw1.webp"
                        alt="Workspace illustration" class="w-full h-auto rounded object-cover" />
                </div>

                <div class="flex flex-col gap-1.5">
                    <div class="flex items-center gap-2">
                        <span class="font-mono text-[11px] font-medium px-2 py-0.5 rounded bg-[#FEF3C7] text-[#78350F]">
                            SPRINT 12
                        </span>
                        <span class="text-xs text-[#9498A8]">
                            156 tasks waiting to be dragged to Done
                        </span>
                    </div>
                    <h2 class="text-xl font-semibold text-[#F0F2F8] m-0 leading-snug">
                        Keep the chaos in the backlog, not the UI.
                    </h2>
                </div>
            </div>
        </aside>

        <!-- Right Auth Form Panel -->
        <main class="bg-[#F7F8FC] p-6 lg:p-10 flex items-center justify-center">
            <div class="w-full max-w-sm flex flex-col gap-5">
                <header class="flex flex-col gap-1">
                    <h1 class="text-2xl font-semibold text-[#191B23] m-0">
                        Welcome back, ticket wrangler
                    </h1>
                    <p class="text-xs text-[#434655] m-0">
                        Your backlog missed you (probably). Sign in to jump back in.
                    </p>
                </header>

                <form @submit.prevent="submitForm" class="flex flex-col gap-3.5">
                    <!-- Email -->
                    <div class="flex flex-col gap-1">
                        <label for="login-email" class="text-xs font-medium text-[#191B23]">Email</label>
                        <input id="login-email" v-model="email" type="email" autocomplete="email"
                            placeholder="alex@jirac.io" @blur="$v.email.$touch()"
                            :class="$v.email.$error ? 'border-[#BA1A1A] focus:border-[#BA1A1A]' : 'border-[#D5D8E4] focus:border-[#004AC6]'"
                            class="w-full px-3 py-2 rounded bg-white border text-sm text-[#191B23] placeholder:text-[#737686] focus:outline-none transition-colors" />
                        <span v-if="$v.email.$error" class="text-[11px] font-medium text-[#BA1A1A]">
                            Email is required!
                        </span>
                    </div>

                    <!-- Password -->
                    <div class="flex flex-col gap-1">
                        <label for="login-password" class="text-xs font-medium text-[#191B23]">Password</label>
                        <div class="relative">
                            <input id="login-password" v-model="password" :type="showPassword ? 'text' : 'password'"
                                autocomplete="current-password" placeholder="Secret sprint passphrase"
                                @blur="$v.password.$touch()"
                                :class="$v.password.$error ? 'border-[#BA1A1A] focus:border-[#BA1A1A]' : 'border-[#D5D8E4] focus:border-[#004AC6]'"
                                class="w-full pl-3 pr-9 py-2 rounded bg-white border text-sm text-[#191B23] placeholder:text-[#737686] focus:outline-none transition-colors" />
                            <button type="button" :aria-label="showPassword ? 'Hide password' : 'Show password'"
                                @click="showPassword = !showPassword"
                                class="absolute inset-y-0 right-0 px-2.5 flex items-center bg-transparent border-0 text-[#737686] hover:text-[#191B23]">
                                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
                                    {{ showPassword ? 'visibility_off' : 'visibility' }}
                                </span>
                            </button>
                        </div>
                        <span v-if="$v.password.$error" class="text-[11px] font-medium text-[#BA1A1A]">
                            Password is required!
                        </span>
                    </div>
                    <div v-if="loginError" class="rounded border border-[#FECACA] bg-[#FEF2F2] px-3 py-2">
                        <p class="text-xs text-[#BA1A1A] m-0">
                            {{ loginError }}
                        </p>
                    </div>
                    <!-- Remember me & Forgot password -->
                    <div class="flex items-center justify-between gap-2 px-0.5 py-1.5">
                        <label for="remember-me"
                            class="flex justify-center items-center gap-2.5 cursor-pointer select-none">
                            <input id="remember-me" type="checkbox"
                                class="w-3.5 h-3.5 rounded border-[#D5D8E4] text-[#004AC6] focus:ring-[#004AC6] m-0" />
                            <span class="text-xs text-[#434655] leading-none pl-0.5">Remember me</span>
                        </label>
                        <a href="#!" class="text-xs font-medium text-[#004AC6] no-underline hover:underline">
                            Forgot password?
                        </a>
                    </div>

                    <!-- Submit Button -->
                    <button type="submit"
                        class="w-full inline-flex items-center justify-center px-4 py-2 rounded border-0 bg-[#004AC6] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors">
                        Let's ship
                    </button>
                </form>

                <!-- Divider -->
                <!-- <div class="flex items-center gap-3">
                    <div class="flex-1 border-t border-[#D5D8E4]"></div>
                    <span class="text-[11px] font-medium text-[#737686]">or continue with</span>
                    <div class="flex-1 border-t border-[#D5D8E4]"></div>
                </div> -->

                <!-- OAuth Buttons -->
                <!--  <div class="grid grid-cols-2 gap-2">
                    <button type="button" @click="router.push('/dashboard')"
                        class="inline-flex items-center justify-center px-3 py-2 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors">
                        Google
                    </button>
                    <button type="button" @click="router.push('/dashboard')"
                        class="inline-flex items-center justify-center px-3 py-2 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors">
                        GitHub
                    </button>
                </div> -->

                <!-- Register Link -->
                <p class="text-xs text-[#434655] text-center m-0">
                    Don't have an account?
                    <button type="button" @click="goToSignUp"
                        class="bg-transparent border-0 p-0 text-xs font-semibold text-[#004AC6] hover:underline ml-0.5">
                        Register
                    </button>
                </p>
            </div>
        </main>
    </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useVuelidate } from '@vuelidate/core';
import { required, email as emailValidator } from '@vuelidate/validators';
import api from '@/plugins/api';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';


const email = ref('');
const password = ref('');
const showPassword = ref(false);
const isLoading = ref(false);
const loginError = ref('');

const router = useRouter();
const authStore = useAuthStore();

const rules = computed(() => ({
    email: { required, email: emailValidator },
    password: { required },
}));

const $v = useVuelidate(rules, { email, password });

const submitForm = async () => {
    const isValid = await $v.value.$validate();

    if (!isValid) {
        return;
    }

    isLoading.value = true;
    loginError.value = '';

    // Direct navigation to dashboard habang wala pang live backend
    // router.push('/dashboard');

    try {
        const { data } = await api.post('/auth/login', {
            email: email.value,
            password: password.value,
        });

        const response = data.data ?? data;

        authStore.setUser(response.user);
        authStore.setAccessToken(response.accessToken);
        authStore.setId(response.user.id);

        // api.defaults.headers.common['Authorization'] = `Bearer ${data.data.accessToken}`;

        router.push('/dashboard');
        // return;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            loginError.value =
                error.response?.data?.message || 'Invalid email or password.';
        } else {
            loginError.value = 'Something went wrong. Please try again.';
        }
        console.error(error);
    } finally {
        isLoading.value = false;
    }
};

const goToSignUp = () => {
    router.push('/signup');
};
</script>
