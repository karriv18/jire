<template>
  <div
    v-if="show"
    tabindex="-1"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-update-task-title"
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
            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">edit_note</span>
          </span>
          <div class="flex flex-col">
            <div class="flex items-center gap-1.5">
              <h5 id="modal-update-task-title" class="text-sm font-semibold text-[#191B23] m-0 leading-tight">
                {{ props.header || 'Update Task' }}
              </h5>
              <span
                v-if="name"
                class="font-mono text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#EDEDF9] text-[#434655]"
              >
                {{ name }}
              </span>
            </div>
            <p class="text-[11px] text-[#434655] m-0">
              Modify task details, story points, and notes.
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
            <label for="update-task-title" class="text-xs font-medium text-[#191B23]">Title</label>
            <input
              id="update-task-title"
              v-model="title"
              type="text"
              placeholder="Title"
              required
              class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label for="update-task-name" class="text-xs font-medium text-[#191B23]">Name / Key</label>
            <input
              id="update-task-name"
              v-model="name"
              type="text"
              placeholder="Name"
              required
              class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] font-mono text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
            />
          </div>
        </div>

        <div class="flex flex-col gap-1">
          <label for="update-task-description" class="text-xs font-medium text-[#191B23]">Description</label>
          <textarea
            id="update-task-description"
            v-model="description"
            rows="2"
            placeholder="Description"
            class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
          ></textarea>
        </div>

        <div class="flex flex-col gap-1">
          <label for="update-task-points" class="text-xs font-medium text-[#191B23]">Story Points</label>
          <input
            id="update-task-points"
            v-model.number="storyPoints"
            type="number"
            min="0"
            placeholder="Story Points"
            class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] font-mono text-xs text-[#191B23] tabular-nums placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
          />
        </div>

        <div class="flex flex-col gap-1">
          <label for="update-task-comments" class="text-xs font-medium text-[#191B23]">Comments</label>
          <textarea
            id="update-task-comments"
            v-model="comments"
            rows="2"
            placeholder="Add update notes or comments..."
            class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] placeholder:text-[#737686] focus:outline-none focus:border-[#004AC6]"
          ></textarea>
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
import { defineProps, defineEmits, ref, watch } from 'vue';

interface TaskInterface {
  id: number;
  title?: string;
  status: string;
  name: string;
  storyPoints: number;
  description: string;
  comments?: string;
  user_type?: string;
  employee_id?: number;
}

const props = defineProps<{
  show: boolean;
  header?: string;
  task?: Partial<TaskInterface> | null;
}>();

const name = ref(props.task?.name);
const title = ref(props.task?.title);
const storyPoints = ref(props.task?.storyPoints);
const description = ref(props.task?.description);
const status = ref(props.task?.status);
const user_type = ref(props.task?.user_type);
const employee_id = ref(props.task?.employee_id);
const comments = ref(props.task?.comments);

const emit = defineEmits<{
  close: [];
  confirm: [payload: TaskInterface];
}>();

const close = () => emit('close');

const confirm = () => {
  emit('confirm', {
    id: props.task?.id ?? 0,
    name: name.value ?? '',
    description: description.value ?? '',
    status: status.value ?? '',
    title: title.value ?? '',
    user_type: user_type.value ?? '',
    employee_id: employee_id.value ?? 0,
    storyPoints: storyPoints.value ?? 0,
    comments: comments.value ?? '',
  });
};

watch(
  () => props.task,
  (newTask) => {
    if (newTask) {
      name.value = newTask.name;
      title.value = newTask.title;
      storyPoints.value = newTask.storyPoints;
      description.value = newTask.description;
      status.value = newTask.status;
      user_type.value = newTask.user_type;
      employee_id.value = newTask.employee_id;
      comments.value = newTask.comments;
    }
  },
  { immediate: true }
);
</script>
