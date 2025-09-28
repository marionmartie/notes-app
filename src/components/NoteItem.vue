<script lang="ts" setup>
import { ref } from 'vue';
import { type NoteType } from '../types/types';

const props = defineProps<{
    note: NoteType
    noteLength: number | undefined
}>()

const isShortDescription = ref(true)
const description = ref(props.note.body.length >= 90 ? props.note.body.slice(0, 90) + '...' : props.note.body)

const toggleDescription = () => {
    description.value = isShortDescription.value ? props.note.body : props.note.body.slice(0, 90) + '...'
    isShortDescription.value = !isShortDescription.value
}

</script>

<template>
    <div class="card-body">
        <p>{{ note.id }}/{{ noteLength }}</p>
        <h3 class="text-3xl font-bold border-b-gray-300 border-b pb-2 mb-2">{{ note.title }}</h3>
        <p class="">
            {{ description }}
            <button @click="toggleDescription" class="link text-blue-700">
                {{ isShortDescription ? 'See less' : 'See more' }}
            </button>
        </p>
      </div>
</template>