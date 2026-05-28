import { supabaseRequest } from './supabase.js';

const table = 'portfolio_api_products';
const ids = ['id', 'name', 'category', 'price', 'stock'];
const el = Object.fromEntries(ids.map((id) => [id, document.querySelector(`#${id}`)]));
let products = [];

async function load() {
  products = await supabaseRequest(table);
  render();
}

function render() {
  document.querySelector('#products').innerHTML = products.map((product) => `
    <article>
      <strong>${product.name}</strong><span>${product.category}</span><span>Rp${Number(product.price).toLocaleString('id-ID')}</span><span>${product.stock} stok</span>
      <div class="actions"><button class="small" data-action="edit" data-id="${product.id}">Edit</button><button class="small danger" data-action="delete" data-id="${product.id}">Hapus</button></div>
    </article>`).join('');
}

document.querySelector('#form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = Object.fromEntries(ids.filter((id) => id !== 'id').map((id) => [id, el[id].value]));
  payload.price = Number(payload.price);
  payload.stock = Number(payload.stock);
  await supabaseRequest(table, {
    method: el.id.value ? 'PATCH' : 'POST',
    id: el.id.value || undefined,
    body: payload,
  });
  event.target.reset();
  el.id.value = '';
  load();
});

document.querySelector('#products').addEventListener('click', async (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const product = products.find((item) => String(item.id) === button.dataset.id);
  if (button.dataset.action === 'delete') {
    await supabaseRequest(table, { method: 'DELETE', id: button.dataset.id });
    load();
  }
  if (button.dataset.action === 'edit' && product) ids.forEach((id) => (el[id].value = product[id] || ''));
});

load();
