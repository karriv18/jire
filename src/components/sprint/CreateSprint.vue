<template>
        <div class="modal fade show d-block" tabindex="-1" role="dialog" >
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">

                        </h5>
                        <button data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="d-flex flex-column justify-content-start align-items-center"></div>
                    </div>
                </div>
            </div>
        </div>
</template>
<script setup lang="ts">
import { defineEmits } from 'vue';

const emit = defineEmits<{
    close: []; 
    confirm: [];
}>();
</script>    