<template>
    <div class="d-flex flex-row">
        <SideBar />
        <div class="flex-grow-1 p-2">
            <div class="container">
                <div class="d-flex justify-content-between align-items-center">
                    <h5>Teams</h5>
                    <button class="btn btn-dark" @click="showModal = true">+ </button>
                </div>
            </div>
            <div class="d-flex flex-wrap gap-2 justify-content-center align-items-center">
                <TeamCard v-for="team in listOfTeams" :key="team.id" :team="team"
                    @click="goToUserTeams(team.id, team.name)" />
            </div>
        </div>
        <TeamCreate :show="showModal" header="Team" @close="handleCloseTeamModal" @confirm="handleSubmitTeam" />
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import SideBar from '@/components/SideBar.vue';
import TeamCard from '@/components/teams/TeamCard.vue';
import api from '@/plugins/api';
import TeamCreate from '@/components/teams/TeamCreate.vue';
import router from '@/router';

interface TeamInterface {
    id?: number;
    name?: string;
    description?: string;
}

const showModal = ref(false);

let teams = ref<TeamInterface[]>([]);

onMounted(() => {
    fetchAllTeams();
})

let listOfTeams = computed(() => {
    return teams.value;
})

const fetchAllTeams = async () => {
    await api.get('/team', {})
        .then(response => {
            let res = response.data;

            teams.value = res.map((team: TeamInterface) => ({
                id: team.id,
                name: team.name,
                description: team.description,
            }))
        })
        .catch(error => {
            console.error(error)
        })
}

const handleCloseTeamModal = () => {
    showModal.value = false
}

const handleSubmitTeam = async (data: TeamInterface) => {
    await api.post('/team/create', {
        name: data.name,
        description: data.description,
    })
        .then(response => {
            console.log(response);
        })
        .catch(error => {
            console.error(error)
        })
    showModal.value = false

    fetchAllTeams();
}

const goToUserTeams = (id: number, name: string) => {
    router.push(`/users/index/${id}/${name}`);
} 
</script>
