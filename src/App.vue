<script setup>
import { onMounted } from 'vue';
import FilterPanel from './components/FilterPanel.vue';
import ItemList from './components/ItemList.vue';
import { useItems } from './composables/useItems.js';
const {items,filters,states,edgeCases,filter,query,loading,error,title,formError,visibleItems,count,load,setState,showEdge,addItem,removeItem,changeStatus} = useItems();
onMounted(() => load());
</script>
<template>
<header class="topbar"><strong>Учебный менеджер</strong><span>ТРПО · ПР № 14</span></header>
<main class="container">
  <section class="hero"><p class="eyebrow">VUE 3 / QUALITY / COMPOSITION API</p><h1>Менеджер задач</h1><p>Список учебных задач, поиск и управление статусами.</p></section>
  <section class="panel"><h2>Проверка состояний</h2><div class="actions"><button v-for="state in states" :key="state.state" class="secondary" @click="setState(state.state)">{{ state.state }}</button><button @click="load()">Загрузить заново</button><button class="secondary" @click="load('items-pr12.json')">Данные ПР 12</button><button class="secondary" @click="load('broken_items.json')">Проверка повреждённых записей</button><button v-for="edge in edgeCases" :key="edge.case" class="secondary" @click="showEdge(edge)">{{ edge.case }}</button></div></section>
  <p v-if="loading" class="panel" role="status">Загрузка...</p>
  <p v-else-if="error" class="panel error" role="alert">{{ error }}</p>
  <template v-else>
    <form class="panel filters" @submit.prevent="addItem"><label>Новая задача<input v-model="title" placeholder="Название" :aria-invalid="!!formError"><small v-if="formError" class="error">{{ formError }}</small></label><button>Добавить</button></form>
    <FilterPanel :filters="filters" :filter="filter" :query="query" @filter="filter=$event" @query="query=$event"/>
    <p class="muted">Найдено: {{ count }} из {{ items.length }}</p>
    <ItemList v-if="count" :items="visibleItems" :filters="filters" @remove="removeItem" @status="changeStatus"/>
    <p v-else class="panel">Нет подходящих записей.</p>
  </template>
</main><footer>Учебный проект · Vue 3</footer>
</template>
