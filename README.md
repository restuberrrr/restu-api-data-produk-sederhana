# API Data Produk Sederhana

REST API CRUD produk menggunakan Go dan MySQL XAMPP.

## Cara Menjalankan

```bash
C:\xampp\mysql\bin\mysql.exe -u root < database/schema.sql
go run .
```

API berjalan di `http://127.0.0.1:8015`.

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

