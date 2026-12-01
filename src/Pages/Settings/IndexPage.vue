<template>
    <!-- <div class="min-h-screen flex flex-row bg-[#F7F8FC] text-[#191B23]"> -->
    <div class="h-screen overflow-hidden flex flex-row bg-[#F7F8FC] text-[#191B23]">
        <SideBar />

        <div class="flex-1 min-w-0 h-full overflow-y-auto p-6">
            <div class="container mx-auto max-w-4xl flex flex-col gap-4">
                <!-- Standardized Compact Header -->
                <div class="flex flex-wrap justify-between items-center gap-3 pb-3 border-b border-[#D5D8E4]">
                    <div>
                        <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">Settings</h5>
                        <p class="text-xs text-[#434655] mt-0.5 mb-0">
                            Manage workspace preferences, notifications, and account security.
                        </p>
                    </div>

                    <div class="flex items-center gap-2">
                        <span v-if="savedMessage"
                            class="text-xs font-medium text-[#15803D] bg-[#DCFCE7] px-2.5 py-1 rounded-full">
                            {{ savedMessage }}
                        </span>
                        <button type="button" @click="saveSettings"
                            class="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded border-0 bg-[#004AC6] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors">
                            <span class="material-symbols-outlined text-[15px]" aria-hidden="true">check</span>
                            <span>Save changes</span>
                        </button>
                    </div>
                </div>

                <!-- Workspace & Display -->
                <section aria-label="Workspace preferences"
                    class="bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col gap-3">
                    <div class="pb-2.5 border-b border-[#D5D8E4]">
                        <h2 class="text-sm font-semibold text-[#191B23] m-0">Workspace &amp; Display</h2>
                        <p class="text-xs text-[#434655] mt-0.5 mb-0">
                            Configure default views and table density for your account.
                        </p>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div class="flex flex-col gap-1">
                            <label for="ws-name" class="text-xs font-medium text-[#191B23]">Workspace Name</label>
                            <input id="ws-name" v-model="settings.workspaceName" type="text"
                                class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] focus:outline-none focus:border-[#004AC6]" />
                        </div>

                        <div class="flex flex-col gap-1">
                            <label for="ws-landing" class="text-xs font-medium text-[#191B23]">Default Landing
                                Page</label>
                            <select id="ws-landing" v-model="settings.defaultLanding"
                                class="w-full px-2.5 py-1.5 rounded bg-[#F7F8FC] border border-[#D5D8E4] text-xs text-[#191B23] focus:outline-none focus:border-[#004AC6]">
                                <option value="Dashboard">Dashboard</option>
                                <option value="Active Sprint">Active Sprint</option>
                                <option value="Tasks Board">Tasks Board</option>
                            </select>
                        </div>
                    </div>

                    <div class="flex flex-col gap-2 pt-0.5">
                        <label
                            class="flex items-center justify-between gap-3 p-2.5 rounded bg-[#F3F3FE] border border-[#D5D8E4] cursor-pointer">
                            <span class="flex flex-col">
                                <span class="text-xs font-semibold text-[#191B23]">
                                    Show story point badges on Kanban cards
                                </span>
                                <span class="text-[11px] text-[#434655]">
                                    Display point estimates directly on task cards in the board view.
                                </span>
                            </span>
                            <input v-model="settings.showStoryPoints" type="checkbox"
                                class="w-3.5 h-3.5 rounded border-[#D5D8E4] text-[#004AC6] focus:ring-[#004AC6] shrink-0" />
                        </label>

                        <label
                            class="flex items-center justify-between gap-3 p-2.5 rounded bg-[#F3F3FE] border border-[#D5D8E4] cursor-pointer">
                            <span class="flex flex-col">
                                <span class="text-xs font-semibold text-[#191B23]">Compact roster density</span>
                                <span class="text-[11px] text-[#434655]">
                                    Reduce row padding in team member tables for larger squads.
                                </span>
                            </span>
                            <input v-model="settings.compactDensity" type="checkbox"
                                class="w-3.5 h-3.5 rounded border-[#D5D8E4] text-[#004AC6] focus:ring-[#004AC6] shrink-0" />
                        </label>
                    </div>
                </section>

                <!-- Notifications -->
                <section aria-label="Notification preferences"
                    class="bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col gap-3">
                    <div class="pb-2.5 border-b border-[#D5D8E4]">
                        <h2 class="text-sm font-semibold text-[#191B23] m-0">Notifications</h2>
                        <p class="text-xs text-[#434655] mt-0.5 mb-0">
                            Choose which sprint and task updates reach your inbox.
                        </p>
                    </div>

                    <div class="flex flex-col gap-2">
                        <label
                            class="flex items-center justify-between gap-3 p-2.5 rounded bg-[#F3F3FE] border border-[#D5D8E4] cursor-pointer">
                            <span class="flex flex-col">
                                <span class="text-xs font-semibold text-[#191B23]">
                                    Task mentions &amp; assignments
                                </span>
                                <span class="text-[11px] text-[#434655]">
                                    Notify immediately when you are assigned or @mentioned.
                                </span>
                            </span>
                            <input v-model="settings.notifyMentions" type="checkbox"
                                class="w-3.5 h-3.5 rounded border-[#D5D8E4] text-[#004AC6] focus:ring-[#004AC6] shrink-0" />
                        </label>

                        <label
                            class="flex items-center justify-between gap-3 p-2.5 rounded bg-[#F3F3FE] border border-[#D5D8E4] cursor-pointer">
                            <span class="flex flex-col">
                                <span class="text-xs font-semibold text-[#191B23]">
                                    Sprint start &amp; close summary
                                </span>
                                <span class="text-[11px] text-[#434655]">
                                    Receive velocity and carryover reports at sprint boundaries.
                                </span>
                            </span>
                            <input v-model="settings.notifySprintSummary" type="checkbox"
                                class="w-3.5 h-3.5 rounded border-[#D5D8E4] text-[#004AC6] focus:ring-[#004AC6] shrink-0" />
                        </label>
                    </div>
                </section>

                <!-- Security -->
                <section aria-label="Security settings"
                    class="bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-col gap-3">
                    <div class="pb-2.5 border-b border-[#D5D8E4] flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h2 class="text-sm font-semibold text-[#191B23] m-0">Security</h2>
                            <p class="text-xs text-[#434655] mt-0.5 mb-0">
                                Password, two-factor authentication, and active sessions.
                            </p>
                        </div>
                        <span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#14532D]">
                            2FA Enabled
                        </span>
                    </div>

                    <div
                        class="flex flex-wrap items-center justify-between gap-3 p-2.5 rounded bg-[#F3F3FE] border border-[#D5D8E4]">
                        <div class="flex items-center gap-2.5">
                            <span class="material-symbols-outlined text-[18px] text-[#434655]" aria-hidden="true">
                                laptop_mac
                            </span>
                            <div class="flex flex-col">
                                <span class="text-xs font-semibold text-[#191B23]">
                                    Windows / macOS · Chrome · Metro Manila
                                </span>
                                <span class="font-mono text-[11px] text-[#737686]">
                                    Current session · Active now
                                </span>
                            </div>
                        </div>

                        <button type="button"
                            class="px-3 py-1.5 rounded bg-white text-[#191B23] border border-[#D5D8E4] text-xs font-medium hover:bg-[#F3F3FE] transition-colors">
                            Change password
                        </button>
                    </div>
                </section>

                <!-- Danger Zone -->
                <section aria-label="Danger zone"
                    class="bg-white border border-[#D5D8E4] rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
                    <div class="flex flex-col">
                        <h2 class="text-sm font-semibold text-[#191B23] m-0">Leave Workspace</h2>
                        <p class="text-xs text-[#434655] mt-0.5 mb-0">
                            Remove your access to {{ settings.workspaceName }} and revoke active tokens.
                        </p>
                    </div>
                    <button type="button" @click="leaveWorkspace"
                        class="inline-flex items-center justify-center px-3 py-1.5 rounded border-0 bg-[#FFDAD6] text-[#93000A] text-xs font-medium hover:bg-[#BA1A1A] hover:text-white transition-colors">
                        Leave workspace
                    </button>
                </section>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import SideBar from '@/components/SideBar.vue';

const router = useRouter();
const savedMessage = ref('');

const settings = ref({
    workspaceName: 'Jirac.io Engineering',
    defaultLanding: 'Dashboard',
    showStoryPoints: true,
    compactDensity: false,
    notifyMentions: true,
    notifySprintSummary: true,
});

const saveSettings = () => {
    savedMessage.value = 'Settings saved';
    setTimeout(() => {
        savedMessage.value = '';
    }, 2500);
};

const leaveWorkspace = () => {
    router.push('/login');
};
</script>
