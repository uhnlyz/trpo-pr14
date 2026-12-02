export function normalizeItems(rows) {
  if (!Array.isArray(rows)) throw new Error('Ожидался массив записей');
  const seen = new Set();
  return rows.filter(row => row && Number.isInteger(row.id) && !seen.has(row.id) && seen.add(row.id)).map(row => ({ id: row.id, title: typeof row.title === 'string' && row.title.trim() ? row.title.trim() : 'Без названия', status: ['new','doing','done'].includes(row.status) ? row.status : row.active === true ? 'done' : 'new', priority: Number(row.priority) || 1 }));
}
export function filterItems(items, filter, query) {
  const q = query.trim().toLowerCase();
  return items.filter(item => (filter === 'all' || item.status === filter) && item.title.toLowerCase().includes(q));
}
export async function readData(file) {
  const response = await fetch(import.meta.env.BASE_URL + 'data/' + file);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}
