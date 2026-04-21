const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); // Дозволяє фронтенду звертатися до бекенду
app.use(express.json());

// Тимчасова база даних у пам'яті
let todos = [
  { id: 1, text: 'Перша задача з сервера', completed: false }
];

// Маршрути (API Endpoints)
app.get('/api/todos', (res) => res.json(todos));

app.post('/api/todos', (req, res) => {
  const newTodo = { id: Date.now(), text: req.body.text, completed: false };
  todos.push(newTodo);
  res.json(newTodo);
});

app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.map(t => t.id == id ? { ...t, ...req.body } : t);
  res.json({ message: 'Оновлено' });
});

app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.filter(t => t.id != id);
  res.status(204).send();
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Сервер працює на порту ${PORT}`));