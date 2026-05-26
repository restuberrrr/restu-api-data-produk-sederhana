const api = 'http://127.0.0.1:8015/products';
const ids = ['id', 'name', 'category', 'price', 'stock'];
const el = Object.fromEntries(ids.map((id) => [id, document.querySelector(`#${id}`)]));
let products = [];

async function load() {
  products = await (await fetch(api)).json();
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
  await fetch(el.id.value ? `${api}/${el.id.value}` : api, {
    method: el.id.value ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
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
    await fetch(`${api}/${button.dataset.id}`, { method: 'DELETE' });
    load();
  }
  if (button.dataset.action === 'edit' && product) ids.forEach((id) => (el[id].value = product[id] || ''));
});

load();

