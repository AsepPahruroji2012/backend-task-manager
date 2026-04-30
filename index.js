const express = require('express');
const db = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Inisialisasi Tabel (Otomatis buat tabel jika belum ada)
const initDB = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      is_completed BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await db.query(queryText);
    console.log('Database tasks table is ready.');
  } catch (err) {
    console.error('Error initializing database:', err.message);
  }
};

initDB();

// 1. Middleware Logging
app.use((req, res, next) => {
  const method = req.method;
  const url = req.url;
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${method} ${url}`);
  next();
});

// GET /tasks - Mengambil semua daftar tugas
app.get('/tasks', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM tasks ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// GET /tasks/:id - Mengambil satu tugas berdasarkan ID
app.get('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT * FROM tasks WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: `Task with ID ${id} not found` });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// POST /tasks - Menambah tugas baru
app.post('/tasks', async (req, res) => {
  try {
    const { title, description } = req.body;
    
    // Validasi Input (Status 400)
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required and cannot be empty' });
    }
    
    const result = await db.query(
      'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
      [title, description]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// PUT /tasks/:id - Mengupdate data tugas
app.put('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, is_completed } = req.body;
    
    const checkTask = await db.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (checkTask.rows.length === 0) {
      return res.status(404).json({ message: `Task with ID ${id} not found` });
    }
    
    const result = await db.query(
      'UPDATE tasks SET title = COALESCE($1, title), description = COALESCE($2, description), is_completed = COALESCE($3, is_completed) WHERE id = $4 RETURNING *',
      [title, description, is_completed, id]
    );
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// DELETE /tasks/:id - Menghapus tugas
app.delete('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: `Task with ID ${id} not found` });
    }
    
    res.json({ message: 'Task deleted successfully', task: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
