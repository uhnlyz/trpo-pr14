<script setup>
import { computed } from 'vue';
const props = defineProps({ item: Object, filters: Array });
const statusOptions = computed(() => props.filters.filter(f => f.id !== 'all'));
const statusTitle = computed(() => statusOptions.value.find(f => f.id === props.item.status)?.title || 'Новая');
const emit = defineEmits(['remove','status']);
</script>
<template><article class="card"><span class="badge">{{ statusTitle }}</span><h2>{{ item.title }}</h2><p>Приоритет: {{ item.priority }}</p><label>Статус<select :value="item.status" @change="emit('status',item.id,$event.target.value)"><option v-for="f in filters.filter(f => f.id !== 'all')" :key="f.id" :value="f.id">{{ f.title }}</option></select></label><button class="secondary" @click="emit('remove',item.id)">Удалить</button></article></template>
