<script setup>
import ItemCard from './ItemCard.vue';
defineProps({ items: Array, filters: Array });
const emit = defineEmits(['remove','status']);
</script>
<template><section class="grid"><ItemCard v-for="item in items" :key="item.id" :item="item" :filters="filters" @remove="emit('remove',$event)" @status="(id,status) => emit('status',id,status)" /></section></template>
