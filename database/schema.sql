CREATE DATABASE IF NOT EXISTS api_data_produk CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE api_data_produk;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  price INT NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, category, price, stock) VALUES
('Mouse Wireless', 'Aksesoris', 85000, 20),
('Keyboard Mechanical', 'Aksesoris', 350000, 8),
('Flashdisk 64GB', 'Storage', 90000, 25)
ON DUPLICATE KEY UPDATE name = VALUES(name);

