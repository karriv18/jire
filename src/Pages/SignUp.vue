<template>
  <div class="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#F7F8FC] text-[#191B23]">
    <!-- Left Illustration Panel -->
    <aside
      class="bg-[#181B22] text-[#F0F2F8] p-6 lg:p-10 flex flex-col justify-center gap-6 border-b lg:border-b-0 lg:border-r border-[#2A2E3B]"
    >
      <div class="flex flex-col gap-4 max-w-md mx-auto w-full">
        <div class="w-full rounded-lg overflow-hidden border border-[#2A2E3B] bg-[#242834] p-2">
          <img
            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
            alt="Workspace collaboration illustration"
            class="w-full h-auto rounded object-cover"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <div class="flex items-center gap-2">
            <span
              class="font-mono text-[11px] font-medium px-2 py-0.5 rounded bg-[#DCFCE7] text-[#14532D]"
            >
              NEW SQUAD
            </span>
            <span class="text-xs text-[#9498A8]">
              Zero spreadsheets required
            </span>
          </div>
          <h2 class="text-xl font-semibold text-[#F0F2F8] m-0 leading-snug">
            Turn sticky-note chaos into shipped sprints.
          </h2>
        </div>
      </div>
    </aside>

    <!-- Right Auth Form Panel -->
    <main class="bg-[#F7F8FC] p-6 lg:p-10 flex items-center justify-center">
      <div class="w-full max-w-sm flex flex-col gap-5">
        <header class="flex flex-col gap-1">
          <h1 class="text-2xl font-semibold text-[#191B23] m-0">
            Join the sprint party
          </h1>
          <p class="text-xs text-[#434655] m-0">
            Create your account in under a minute.
          </p>
        </header>

        <form @submit.prevent="createAnAccount" class="flex flex-col gap-3.5">
          <!-- Name -->
          <div class="flex flex-col gap-1">
            <label for="signup-name" class="text-xs font-medium text-[#191B23]">Name</label>
            <input
              id="signup-name"
              v-model="name"
              type="text"
              autocomplete="name"
              placeholder="Alex Morgan"
              @blur="$v.name.$touch()"
              :class="$v.name.$error ? 'border-[#BA1A1A] focus:border-[#BA1A1A]' : 'border-[#D5D8E4] focus:border-[#004AC6]'"
              class="w-full px-3 py-2 rounded bg-white border text-sm text-[#191B23] placeholder:text-[#737686] focus:outline-none transition-colors"
            />
            <span v-if="$v.name.$error" class="text-[11px] font-medium text-[#BA1A1A]">
              Name is required!
            </span>
          </div>

          <!-- Email -->
          <div class="flex flex-col gap-1">
            <label for="signup-email" class="text-xs font-medium text-[#191B23]">Email</label>
            <input
              id="signup-email"
              v-model="email"
              type="email"
              autocomplete="email"
              placeholder="alex@jirac.io"
              @blur="$v.email.$touch()"
              :class="$v.email.$error ? 'border-[#BA1A1A] focus:border-[#BA1A1A]' : 'border-[#D5D8E4] focus:border-[#004AC6]'"
              class="w-full px-3 py-2 rounded bg-white border text-sm text-[#191B23] placeholder:text-[#737686] focus:outline-none transition-colors"
            />
            <span v-if="$v.email.$error" class="text-[11px] font-medium text-[#BA1A1A]">
              {{ $v.email.$errors[0]?.$message || 'Email is required!' }}
            </span>
          </div>

          <!-- Password -->
          <div class="flex flex-col gap-1">
            <label for="signup-password" class="text-xs font-medium text-[#191B23]">Password</label>
            <div class="relative">
              <input
                id="signup-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="At least 8 characters"
                @blur="$v.password.$touch()"
                :class="$v.password.$error ? 'border-[#BA1A1A] focus:border-[#BA1A1A]' : 'border-[#D5D8E4] focus:border-[#004AC6]'"
                class="w-full pl-3 pr-9 py-2 rounded bg-white border text-sm text-[#191B23] placeholder:text-[#737686] focus:outline-none transition-colors"
              />
              <button
                type="button"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-0 px-2.5 flex items-center bg-transparent border-0 text-[#737686] hover:text-[#191B23]"
              >
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {{ showPassword ? 'visibility_off' : 'visibility' }}
                </span>
              </button>
            </div>
            <span v-if="$v.password.$error" class="text-[11px] font-medium text-[#BA1A1A]">
              Password is required!
            </span>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="w-full inline-flex items-center justify-center px-4 py-2 rounded border-0 bg-[#004AC6] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors mt-1"
          >
            Create account
          </button>
        </form>

        <!-- Divider -->
        <div class="flex items-center gap-3">
          <div class="flex-1 border-t border-[#D5D8E4]"></div>
          <span class="text-[11px] font-medium text-[#737686]">or sign up with</span>
          <div class="flex-1 border-t border-[#D5D8E4]"></div>
        </div>

        <!-- OAuth Buttons -->
        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            @click="router.push('/dashboard')"
            class="inline-flex items-center justify-center px-3 py-2 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors"
          >
            Google
          </button>
          <button
            type="button"
            @click="router.push('/dashboard')"
            class="inline-flex items-center justify-center px-3 py-2 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors"
          >
            GitHub
          </button>
        </div>

        <!-- Login Link -->
        <p class="text-xs text-[#434655] text-center m-0">
          Already have an account?
          <button
            type="button"
            @click="goToLogin"
            class="bg-transparent border-0 p-0 text-xs font-semibold text-[#004AC6] hover:underline ml-0.5"
          >
            Login
          </button>
        </p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import useVuelidate from '@vuelidate/core';
import { required, email as emailValidator } from '@vuelidate/validators';
// import api from '@/plugins/api';

const name = ref('');
const email = ref('');
// const position = 'admin';
const password = ref('');
const showPassword = ref(false);
const router = useRouter();

const rules = computed(() => ({
  name: { required },
  email: { required, email: emailValidator },
  password: { required },
}));

const $v = useVuelidate(rules, { name, email, password });

const createAnAccount = async () => {
  const isValid = await $v.value.$validate();

  if (!isValid) {
    return;
  }

  // Direct navigation to login habang wala pang live backend
  router.push('/login');

  /* try {
    await api.post('/auth/signup', {
      name: name.value,
      email: email.value,
      position,
      password: password.value,
    });

    router.push('/login');
  } catch (e) {
    console.error(e);
  } */
};

const goToLogin = () => {
  router.push('/login');
};
</script>