import React, { useState, useEffect } from 'react';
import Create from './create.jsx';
import axios from 'axios';
import { BsFillCheckCircleFill, BsCircleFill, BsFillTrashFill } from 'react-icons/bs';

function Home() {
    const [todos, setTodos] = useState([]);

    // Fetch all tasks
    const fetchTodos = () => {
        axios.get("http://localhost:3001/todos")
            .then(res => setTodos(res.data))
            .catch(err => console.log(err));
    }

    useEffect(() => {
        fetchTodos();
    }, []);

    // Mark task as done
    const handleEdit = (id) => {
        axios.put("http://localhost:3001/update/" + id)
            .then(() => fetchTodos())
            .catch(err => console.log(err));
    }

    // Delete task
    const handleDelete = (id) => {
        axios.delete("http://localhost:3001/delete/" + id)
            .then(() => fetchTodos())
            .catch(err => console.log(err));
    }

    return (
        <div className="home">
            <h1>Welcome to the To-Do List App</h1>
            <Create fetchTodos={fetchTodos} />
            {
                todos.length === 0 ? (
                    <div><h2>No record</h2></div>
                ) : (
                    todos.map(todo => (
                        <div className="task" key={todo._id}>
                            <div className="checkbox" onClick={() => handleEdit(todo._id)}>
                                {todo.done ? <BsFillCheckCircleFill className="icon" /> : <BsCircleFill className="icon" />}
                                <p className={todo.done ? "line_through" : ""}>{todo.task}</p>
                            </div>
                            <div>
                                <span>
                                    <BsFillTrashFill className='icon' onClick={() => handleDelete(todo._id)} />
                                </span>
                            </div>
                        </div>
                    ))
                )
            }
        </div>
    );
}

export default Home;
