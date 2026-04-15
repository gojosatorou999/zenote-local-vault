const express = require('express');
const cors = require('cors');
const db = require('./database');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Get all notes or search
app.get('/api/notes', (req, res) => {
    const { query } = req.query;
    let sql = 'SELECT * FROM notes ORDER BY created_at DESC';
    let params = [];

    if (query) {
        sql = 'SELECT * FROM notes WHERE title LIKE ? OR content LIKE ? ORDER BY created_at DESC';
        params = [`%${query}%`, `%${query}%`];
    }

    db.all(sql, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Add a new note
app.post('/api/notes', (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        res.status(400).json({ error: 'Title and content are required' });
        return;
    }

    const sql = 'INSERT INTO notes (title, content) VALUES (?, ?)';
    db.run(sql, [title, content], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ id: this.lastID, title, content });
    });
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM notes WHERE id = ?';
    db.run(sql, id, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ deleted: this.changes });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
