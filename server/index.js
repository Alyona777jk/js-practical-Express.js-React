const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let todos = [
    { id: 1, text: 'Вивчити Express', completed: false },
    { id: 2, text: 'Налаштувати CORS', completed: true }
];

// Отримати всі задачі
app.get('/api/todos', (req, res) => {
    res.json(todos);
});

// Додати задачу
app.post('/api/todos', (req, res) => {
    const newTodo = {
        id: Date.now(),
        text: req.body.text,
        completed: false
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

// Видалити задачу
app.delete('/api/todos/:id', (req, res) => {
    const { id } = req.params;
    todos = todos.filter(todo => todo.id !== parseInt(id));
    res.status(204).send();
});

// Редагувати задачу (зміна статусу)
app.put('/api/todos/:id', (req, res) => {
    const { id } = req.params;
    const { text, completed } = req.body;
    todos = todos.map(todo => 
        todo.id === parseInt(id) ? { ...todo, text: text || todo.text, completed: completed ?? todo.completed } : todo
    );
    res.json(todos.find(todo => todo.id === parseInt(id)));
});

app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});