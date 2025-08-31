const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const Todo = require('./Models/Todo');

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/task', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// Add task
app.post('/add', (req, res) => {
    const { task } = req.body;
    Todo.create({ task })
        .then(result => res.json(result))
        .catch(err => res.json(err));
});

// Update task (toggle done)
app.put('/update/:id', (req, res) => {
    const { id } = req.params;
    Todo.findByIdAndUpdate(id, { done: true }, { new: true })
        .then(result => res.json(result))
        .catch(err => res.json(err));
});

// Delete task
app.delete('/delete/:id', (req, res) => {
    const { id } = req.params;
    Todo.findByIdAndDelete(id)
        .then(result => res.json(result))
        .catch(err => res.json(err));
});

// Get all tasks
app.get('/todos', (req, res) => {
    Todo.find()
        .then(result => res.json(result))
        .catch(err => res.json(err));
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});
