import { ref, computed } from 'vue';
import { normalizeItems, filterItems, readData } from '../logic.js';

export function useItems() {
  const items = ref([]), original = ref([]), filters = ref([]), states = ref([]), edgeCases = ref([]);
  const filter = ref('all'), query = ref(''), loading = ref(true), error = ref('');
  const title = ref(''), formError = ref('');
  let nextId = 1;
  const visibleItems = computed(() => filterItems(items.value, filter.value, query.value));
  const count = computed(() => visibleItems.value.length);
  function replaceItems(rows) {
    items.value = normalizeItems(rows);
    nextId = Math.max(0,...items.value.map(x => x.id)) + 1;
    filter.value = 'all'; query.value = '';
  }
  function setState(state) {
    loading.value = state === 'loading';
    error.value = state === 'error' ? states.value.find(s => s.state === 'error')?.message || 'Ошибка' : '';
    replaceItems(state === 'empty' ? [] : original.value);
  }
  let requestId = 0;
  async function load(file = 'items.json') {
    const id = ++requestId;
    loading.value = true; error.value = '';
    try {
      const [rows, options, ui, edges] = await Promise.all([file,'filters.json','ui_states.json','edge_cases.json'].map(readData));
      if (id !== requestId) return;
      original.value = normalizeItems(rows); filters.value = options; states.value = ui; edgeCases.value = edges;
      setState('success');
    } catch (e) { if (id === requestId) error.value = e.message; }
    finally { if (id === requestId) loading.value = false; }
  }
  function showEdge(edge) { loading.value = false; error.value = ''; replaceItems(edge.items); }
  function addItem() {
    if (!title.value.trim()) { formError.value = 'Введите название'; return; }
    items.value.push({id: nextId++,title:title.value.trim(),status:'new',priority:1});
    title.value = ''; formError.value = ''; filter.value = 'all'; query.value = '';
  }
  function removeItem(id) { items.value = items.value.filter(item => item.id !== id); }
  function changeStatus(id,status) { items.value = items.value.map(item => item.id === id ? {...item,status} : item); }
  return { items, filters, states, edgeCases, filter, query, loading, error, title, formError, visibleItems, count, load, setState, showEdge, addItem, removeItem, changeStatus, replaceItems };
}
