<template>
  <div
    v-if="show"
    tabindex="-1"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-project-title"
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
            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">create_new_folder</span>
          </span>
          <div class="flex flex-col">
            <h5 id="modal-project-title" class="text-sm font-semibold text-[#191B23] m-0 leading-tight">
              {{ props.header || 'Create Project' }}
            </h5>
            <p class="text-[11px] text-[#434655] m-0">
              Set up workspace details and timeline.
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
            <label for="project-title" class="text-xs font-medium text-[#191B23]">Title</label>
            <input
              id="project-title"
              v-model="title"
              type="text"
              placeholder="Customer Portal v2"
              required
              class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label for="project-name" class="text-xs font-medium text-[#191B23]">Name / Key</label>
            <input
              id="project-name"
              v-model="name"
              type="text"
              placeholder="PORTAL-V2"
              required
              class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] font-mono text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
            />
          </div>
        </div>

        <div class="flex flex-col gap-1">
          <div class="flex items-center justify-between">
            <label for="project-description" class="text-xs font-medium text-[#191B23]">Description</label>
            <span class="font-mono text-[10px] text-[#737686]">Optional</span>
          </div>
          <textarea
            id="project-description"
            v-model="description"
            rows="2"
            placeholder="Outline objectives and deliverables..."
            class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
          ></textarea>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div class="flex flex-col gap-1">
            <label for="project-start" class="text-xs font-medium text-[#191B23]">Start Date</label>
            <input
              id="project-start"
              v-model="start_date"
              type="date"
              class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] tabular-nums focus:outline-none focus:border-[#004AC6]"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label for="project-end" class="text-xs font-medium text-[#191B23]">End Date</label>
            <input
              id="project-end"
              v-model="expiration_date"
              type="date"
              class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] tabular-nums focus:outline-none focus:border-[#004AC6]"
            />
          </div>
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

interface ProjectInterface {
  id?: number;
  status: string;
  description: string;
  title: string;
  is_active: boolean;
  name: string;
  start_date: string;
  expiration_date: string;
}

const name = ref('');
const status = ref('');
const description = ref('');
const title = ref('');
const is_active = ref(false);
const start_date = ref('');
const expiration_date = ref('');

const emit = defineEmits<{
  close: [];
  confirm: [payload: ProjectInterface];
}>();

const props = defineProps<{
  show: boolean;
  header?: string;
  item?: ProjectInterface;
}>();

const close = () => {
  name.value = '';
  status.value = '';
  description.value = '';
  title.value = '';
  is_active.value = false;
  start_date.value = '';
  expiration_date.value = '';
  emit('close');
};

const confirm = () => {
  emit('confirm', {
    name: name.value ?? '',
    status: status.value ?? '',
    description: description.value ?? '',
    title: title.value ?? '',
    is_active: is_active.value ?? false,
    start_date: start_date.value.toString() ?? null,
    expiration_date: expiration_date.value.toString() ?? null,
  });
  name.value = '';
  status.value = '';
  description.value = '';
  title.value = '';
  is_active.value = false;
  start_date.value = '';
  expiration_date.value = '';
};
</script>