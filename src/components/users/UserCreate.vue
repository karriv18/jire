<template>
  <div
    v-if="show"
    tabindex="-1"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-add-user-title"
    @click.self="close"
    @keydown.esc="close"
    class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
  >
    <div
      class="w-full max-w-md bg-white border border-[#D5D8E4] rounded-xl shadow-2xl overflow-hidden text-[#191B23]"
    >
      <!-- Compact Modal Header -->
      <header
        class="px-4 py-2.5 bg-[#F3F3FE] border-b border-[#D5D8E4] flex items-center justify-between gap-2.5"
      >
        <div class="flex items-center gap-2.5">
          <span
            class="w-8 h-8 rounded-lg bg-[#DBE1FF] text-[#182D63] flex items-center justify-center shrink-0"
          >
            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">person_add</span>
          </span>
          <div class="flex flex-col">
            <h5 id="modal-add-user-title" class="text-sm font-semibold text-[#191B23] m-0 leading-tight">
              {{ props.header || 'Add Team Member' }}
            </h5>
            <p class="text-[11px] text-[#434655] m-0">
              Invite a teammate and assign their position.
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Close modal"
          @click="close"
          class="inline-flex items-center justify-center w-6 h-6 rounded border-0 bg-transparent text-[#434655] hover:bg-[#EDEDF9] hover:text-[#191B23] transition-colors"
        >
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">close</span>
        </button>
      </header>

      <!-- Compact Modal Form Body -->
      <form @submit.prevent="confirm" class="p-4 flex flex-col gap-2.5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div class="flex flex-col gap-1">
            <label for="user-name" class="text-xs font-medium text-[#191B23]">Name</label>
            <input
              id="user-name"
              v-model="name"
              type="text"
              placeholder="Jordan Lee"
              required
              class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label for="user-email" class="text-xs font-medium text-[#191B23]">Email</label>
            <input
              id="user-email"
              v-model="email"
              type="email"
              placeholder="jordan@jirac.io"
              required
              class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
            />
          </div>
        </div>

        <div class="flex flex-col gap-1">
          <label for="user-position" class="text-xs font-medium text-[#191B23]">Position</label>
          <input
            id="user-position"
            v-model="position"
            type="text"
            placeholder="Backend Engineer"
            required
            class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
          />
        </div>

        <!-- Compact Modal Footer -->
        <footer class="pt-2.5 mt-0.5 border-t border-[#D5D8E4] flex items-center justify-end gap-1.5">
          <button
            type="button"
            @click="close"
            class="px-3 py-1.5 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors"
          >
            Close
          </button>
          <button
            type="submit"
            class="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors"
          >
            <span class="material-symbols-outlined text-[14px]" aria-hidden="true">check</span>
            <span>Save changes</span>
          </button>
        </footer>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits, ref } from 'vue';

interface UserInterface {
  name: string;
  email: string;
  position: string;
}

const emit = defineEmits<{
  close: [];
  confirm: [payload: UserInterface];
}>();

const name = ref('');
const email = ref('');
const position = ref('');

const props = defineProps<{
  show: boolean;
  header: string;
  user?: UserInterface;
}>();

const close = () => {
  name.value = '';
  email.value = '';
  position.value = '';
  emit('close');
};

const confirm = () => {
  emit('confirm', {
    name: name.value,
    email: email.value,
    position: position.value,
  });
  name.value = '';
  email.value = '';
  position.value = '';
};
</script>
