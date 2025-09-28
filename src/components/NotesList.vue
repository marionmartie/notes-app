<script setup lang="ts">
import { onMounted, reactive } from 'vue';
import { type NoteType } from '../types/types';
import axios from 'axios';
import NoteItem from './NoteItem.vue';

interface State {
    notes: NoteType[] | null
    loading: boolean
}

const state = reactive<State>({
    notes: null,
    loading: true,
})

onMounted(async () => {
    try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/posts')
        state.notes = res.data
    } catch (e) {
        console.log("Error loading data: " + e)
    }
})
</script>

<template>
    <div v-for="note in state.notes?.slice(0, 6)" class="card bg-base-00 shadow-md">
      <NoteItem :note="note" :noteLength="state.notes?.length" />
    </div>
</template>