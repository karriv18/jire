<template>
  <div class="min-h-screen flex flex-row bg-[#F7F8FC] text-[#191B23]">
    <SideBar />

    <div class="flex-1 p-6">
      <div class="container mx-auto flex flex-col gap-4">
        <!-- Standardized Compact Header + Filter Tabs -->
        <div class="flex flex-wrap justify-between items-center gap-3 pb-3 border-b border-[#D5D8E4]">
          <div>
            <h5 class="text-xl font-medium leading-tight text-[#191B23] m-0">Inbox</h5>
            <p class="text-xs text-[#434655] mt-0.5 mb-0">
              Mentions, task assignments, and sprint updates
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Notification filters"
            class="inline-flex items-center gap-1 p-1 rounded bg-[#EDEDF9] border border-[#D5D8E4]"
          >
            <button
              type="button"
              role="tab"
              :aria-selected="activeFilter === 'all'"
              @click="activeFilter = 'all'"
              :class="filterTabClass('all')"
            >
              All
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeFilter === 'unread'"
              @click="activeFilter = 'unread'"
              :class="filterTabClass('unread')"
            >
              Unread
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeFilter === 'mentions'"
              @click="activeFilter = 'mentions'"
              :class="filterTabClass('mentions')"
            >
              Mentions
            </button>
          </div>
        </div>

        <!-- Empty State -->
     <!--    <div
          class="flex flex-col items-center justify-center py-12 px-4 bg-white border border-[#D5D8E4] rounded-xl text-center"
        >
          <div class="w-11 h-11 rounded-lg bg-[#DBE1FF] text-[#182D63] flex items-center justify-center mb-3">
            <span class="material-symbols-outlined text-[22px]" aria-hidden="true">inbox</span>
          </div>
          <p class="text-base font-semibold text-[#191B23] mb-1">No Notifications yet.</p>
          <p class="text-xs text-[#434655] max-w-xs m-0">
            You're all caught up! Mentions, task assignments, and sprint updates will appear here.
          </p>
        </div>
 -->
        <!-- Compact Notifications Feed -->
        <section
          v-if="filteredNotifications.length > 0"
          aria-label="Notifications"
          class="bg-white border border-[#D5D8E4] rounded-lg overflow-hidden"
        >
          <header class="px-4 py-2.5 border-b border-[#D5D8E4] flex items-center justify-between">
            <h2 class="text-sm font-semibold text-[#191B23] m-0">Today</h2>
            <button
              type="button"
              @click="markAllAsRead"
              class="text-xs font-medium text-[#004AC6] bg-transparent border-0 p-0 hover:underline"
            >
              Mark all read
            </button>
          </header>

          <div class="divide-y divide-[#D5D8E4] max-h-[72vh] overflow-y-auto">
            <div
              v-for="notification in filteredNotifications"
              :key="notification.id"
              @click="markAsRead(notification.id)"
              :class="notification.unread ? 'bg-[#F3F3FE]' : 'bg-white'"
              class="px-4 py-3 flex items-start justify-between gap-3 cursor-pointer hover:bg-[#EDEDF9]/60 transition-colors duration-100"
            >
              <div class="flex items-start gap-3 min-w-0">
                <span
                  :class="avatarColorClass(notification.initials)"
                  class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium shrink-0 mt-0.5"
                >
                  {{ notification.initials || 'J' }}
                </span>

                <div class="flex flex-col gap-0.5 min-w-0">
                  <p class="text-sm text-[#191B23] m-0 leading-snug">
                    <span class="font-semibold">{{ notification.actor }}</span>
                    {{ ' ' + notification.action + ' ' }}
                    <span
                      v-if="notification.issueCode"
                      :class="notification.unread ? 'text-[#004AC6]' : 'text-[#737686]'"
                      class="font-mono text-xs font-medium"
                    >
                      {{ notification.issueCode }}
                    </span>
                    <span v-if="notification.issueTitle"> {{ notification.issueTitle }}</span>
                  </p>
                  <p class="text-xs text-[#434655] m-0 truncate">
                    {{ notification.message }}
                  </p>
                </div>
              </div>

              <div class="flex items-center gap-2 shrink-0 pt-0.5">
                <span class="text-[11px] font-medium text-[#737686] tabular-nums">
                  {{ notification.timeAgo || 'Just now' }}
                </span>
                <span
                  v-if="notification.unread"
                  class="w-2 h-2 rounded-full bg-[#2563EB]"
                  aria-label="Unread"
                ></span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SideBar from '@/components/SideBar.vue';
import { onMounted, ref, computed } from 'vue';
// import api from '@/plugins/api';
// import { useAuthStore } from '@/stores/auth';

interface NotificationInterface {
  id: string;
  project_id?: number;
  data: string;
  message?: string;
  initials?: string;
  actor?: string;
  action?: string;
  issueCode?: string;
  issueTitle?: string;
  timeAgo?: string;
  unread?: boolean;
  isMention?: boolean;
}

const dummyNotifications: NotificationInterface[] = [
  {
    id: '1',
    data: '{"message":"Can you review the PKCE fallback before we merge?"}',
    initials: 'SL',
    actor: 'Samira Lin',
    action: 'mentioned you in',
    issueCode: 'JIR-104',
    issueTitle: 'Finalize OAuth refresh',
    message: '"Can you review the PKCE fallback before we merge?"',
    timeAgo: '18m ago',
    unread: true,
    isMention: true,
  },
  {
    id: '2',
    data: '{"message":"Migrate workspace permissions to RBAC v2"}',
    initials: 'DK',
    actor: 'Devon Kim',
    action: 'moved',
    issueCode: 'JIR-091',
    issueTitle: 'to Done',
    message: 'Migrate workspace permissions to RBAC v2',
    timeAgo: '2h ago',
    unread: true,
    isMention: false,
  },
  {
    id: '3',
    data: '{"message":"Update shortcut guide"}',
    initials: 'PN',
    actor: 'Priya Nair',
    action: 'assigned',
    issueCode: 'JIR-112',
    issueTitle: 'to you',
    message: 'Update shortcut guide',
    timeAgo: '5h ago',
    unread: false,
    isMention: false,
  },
  {
    id: '4',
    data: '{"message":"28 of 44 story points completed with 6 days remaining"}',
    initials: 'J',
    actor: 'Sprint 12',
    action: 'reached 64% completion',
    message: '28 of 44 story points completed with 6 days remaining',
    timeAgo: 'Yesterday',
    unread: false,
    isMention: false,
  },
];

onMounted(() => {
  // Pansamantalang dummy data; i-uncomment ang fetchAllNotification() kapag live API na
  items.value = dummyNotifications;
  // fetchAllNotification();
});

let items = ref<NotificationInterface[]>([]);
const activeFilter = ref<'all' | 'unread' | 'mentions'>('all');

let listOfNotification = computed(() => {
  return items.value;
});

const filteredNotifications = computed(() => {
  if (activeFilter.value === 'unread') {
    return listOfNotification.value.filter((item) => item.unread);
  }
  if (activeFilter.value === 'mentions') {
    return listOfNotification.value.filter((item) => item.isMention);
  }
  return listOfNotification.value;
});

const filterTabClass = (tab: 'all' | 'unread' | 'mentions') => {
  const base = 'px-2.5 py-1 rounded border-0 text-xs font-medium transition-colors duration-100';
  return activeFilter.value === tab
    ? `${base} bg-white text-[#191B23] shadow-xs`
    : `${base} bg-transparent text-[#434655] hover:text-[#191B23]`;
};

const avatarColorClass = (initials?: string) => {
  if (initials === 'J') return 'bg-[#2563EB] text-[#EEEFFF]';
  if (initials === 'SL' || initials === 'PN') return 'bg-[#DBE1FF] text-[#182D63]';
  return 'bg-[#FFDBCD] text-[#581E00]';
};

// const authStore = useAuthStore();

/* const fetchAllNotification = async () => {
  try {
    const employeeId = authStore.getId();
    const res = await api.get(`/notifications/getNotification/${employeeId}`);
    const data = res.data.notifications;

    items.value = data.map((notification: NotificationInterface) => {
      console.log(notification);
      return {
        id: notification.id,
        project_id: notification.project_id,
        actor: 'Notification',
        action: '',
        message: JSON.parse(notification.data).message,
        unread: true,
      };
    });
  } catch (error) {
    console.error(error);
  }
}; */

const markAsRead = async (id: string) => {
  // Dummy local update para gumana agad habang walang backend
  const target = items.value.find((n) => n.id === id);
  if (target) {
    target.unread = false;
  }

  /* try {
    const response = api.put('/notifications/markAsRead', {
      id: id,
      read_at: '2025-01-01',
    });

    console.log(response);
    fetchAllNotification();
  } catch (error) {
    console.error(error);
  } */
};

const markAllAsRead = () => {
  items.value.forEach((n) => {
    n.unread = false;
  });
};
</script>