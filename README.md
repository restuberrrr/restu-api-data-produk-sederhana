# API Data Produk Sederhana

CRUD produk menggunakan Supabase REST API. Repository ini juga menyimpan versi latihan Go API lokal di folder `backend-go-reference` sebagai referensi backend.

## Cara Menjalankan

```bash
python -m http.server 8015
```

Buka `http://127.0.0.1:8015`.

Database cloud dibuat lewat SQL di repository portfolio utama: `supabase/schema.sql`.

## Endpoint

- `GET /products`
- `POST /products`
- `PUT /products/{id}`
- `DELETE /products/{id}`

## Contoh Body

```json
{
  "name": "Keyboard Wireless",
  "category": "Aksesoris",
  "price": 150000,
  "stock": 12
}
```
