import { defineStore } from "pinia";
import { ref } from "vue";

interface Widget { 
    id: number; 
    name: string; 
    value: string;
}

export const useDashboardStore = defineStore("dashboard", () => { 
    const widgets = ref<Widget[]>([]); 
    const loading = ref(false);

    const setWidgets = (data: Widget[]) => { 
        widgets.value = data;
    }

    const addWidget = (widget: Widget) => { 
        widgets.value.push(widget);
    }

    const setLoading = (state: boolean) => { 
        loading.value = state;
    }

    return { widgets, loading, setWidgets, addWidget, setLoading }
});
