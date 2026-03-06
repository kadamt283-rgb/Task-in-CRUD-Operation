const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let todos = [
    { id: 1, task: "Buy milk", completed: false },
    { id: 2, task: "Learn Express", completed: true }
];

app.get('/todos', (req, res) => {
    res.json(todos);
});

app.post('/todos', (req, res) => {
    const { task } = req.body;
    if (!task) return res.status(400).json({ error: "Task is required" });

    const newTodo = {
        id: todos.length + 1,
        task,
        completed: false
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.patch('/todos/:id/complete', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);

    if (todo) {
        todo.completed = true;
        res.json(todo);
    } else {
        res.status(404).json({ error: "Todo not found" });
    }
});

app.delete('/todos/completed', (req, res) => {
    const initialCount = todos.length;
    todos = todos.filter(t => !t.completed);
    res.json({ message: `Deleted ${initialCount - todos.length} completed todos` });
});

app.listen(port, () => {
    console.log(`Task 17 (To-Do API) is running at http://localhost:${port}`);
});
