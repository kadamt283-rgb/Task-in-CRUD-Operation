const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let notes = [];


app.get('/notes', (req, res) => {
    res.json(notes);
});


app.post('/notes', (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json({ error: "Title and content are required" });

    const now = new Date();
    const newNote = {
        id: notes.length + 1,
        title,
        content,
        createdAt: now,
        updatedAt: now
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});


app.put('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, content } = req.body;

    const note = notes.find(n => n.id === id);
    if (!note) return res.status(404).json({ error: "Note not found" });

    if (title) note.title = title;
    if (content) note.content = content;
    note.updatedAt = new Date();

    res.json(note);
});

app.listen(port, () => {
    console.log(`Task 18 (Notes API) is running at http://localhost:${port}`);
});
