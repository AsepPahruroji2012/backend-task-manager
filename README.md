# Task Manager Backend API

Sistem backend sederhana untuk aplikasi Task Manager yang dibangun menggunakan Node.js, Express, dan PostgreSQL. Project ini mencakup fitur logging middleware, validasi input, dan manajemen tugas (CRUD).

## 🚀 Fitur Utama

- **CRUD Tasks**: Kelola daftar tugas (Create, Read, Update, Delete).
- **Middleware Logging**: Mencatat setiap request (Method, URL, Timestamp) ke console.
- **Validasi Input**: Validasi field `title` pada saat pembuatan tugas (Status 400).
- **Error Handling**: Penanganan error 404 jika data tidak ditemukan.
- **Auto DB Init**: Otomatis membuat tabel `tasks` saat aplikasi dijalankan pertama kali.

## 🛠️ Teknologi yang Digunakan

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Library**: `pg` (PostgreSQL Client), `dotenv` (Environment Variables)
- **Tooling**: `nodemon` (Development tool)

## 📦 Instalasi

1. **Clone repository ini** (jika menggunakan git):
   ```bash
   git clone https://github.com/AsepPahruroji2012/backend-task-manager.git
   cd backend-task-manager
   ```

2. **Install dependensi**:
   ```bash
   npm install
   ```

3. **Konfigurasi Database**:
   - Buat database baru di PostgreSQL lokal Anda dengan nama `task_manager`.
   - Salin file `.env` dan sesuaikan dengan kredensial PostgreSQL Anda:
     ```env
     DB_USER=postgres
     DB_PASSWORD=password_anda
     DB_HOST=localhost
     DB_PORT=5432
     DB_DATABASE=task_manager
     PORT=3000
     ```

## 🏃 Menjalankan Aplikasi

Jalankan aplikasi dalam mode pengembangan (menggunakan nodemon):
```bash
npm run dev
```
Aplikasi akan berjalan di `http://localhost:3000`.

## 📖 Dokumentasi API

### 1. Ambil Semua Tugas
- **Endpoint**: `GET /tasks`
- **Deskripsi**: Mengambil seluruh daftar tugas yang tersimpan.
- **Respon**: `200 OK` (Array of objects)

### 2. Ambil Tugas Berdasarkan ID
- **Endpoint**: `GET /tasks/:id`
- **Deskripsi**: Mengambil satu detail tugas.
- **Respon**: 
  - `200 OK` jika ditemukan.
  - `404 Not Found` jika ID tidak terdaftar.

### 3. Tambah Tugas Baru
- **Endpoint**: `POST /tasks`
- **Body (JSON)**:
  ```json
  {
    "title": "Nama Tugas",
    "description": "Deskripsi tugas (opsional)"
  }
  ```
- **Respon**: 
  - `201 Created` jika berhasil.
  - `400 Bad Request` jika `title` kosong.

### 4. Update Tugas
- **Endpoint**: `PUT /tasks/:id`
- **Body (JSON)**:
  ```json
  {
    "title": "Update Nama",
    "description": "Update Deskripsi",
    "is_completed": true
  }
  ```
- **Respon**: `200 OK` atau `404 Not Found`.

### 5. Hapus Tugas
- **Endpoint**: `DELETE /tasks/:id`
- **Respon**: `200 OK` atau `404 Not Found`.

## 📝 Contoh Testing (cURL)

**Tambah Tugas:**
```bash
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title": "Belajar Backend", "description": "Latihan Node.js"}'
```

**Lihat Tugas:**
```bash
curl http://localhost:3000/tasks
```

---
**Dibuat untuk Tugas Backend Task Manager.**
