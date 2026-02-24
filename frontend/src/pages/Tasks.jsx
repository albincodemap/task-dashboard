import React, { useEffect, useState } from 'react';
import API from '../services/api';
import Navbar from '../components/Navbar';


function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [loading, setLoading] = useState(true);
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        try {

            const response = await API.get('/tasks');
            setTasks(response.data.tasks  || []);
            setLoading(false);

        } catch (error) {
            
            setError('Failed to load tasks');
            setLoading(false);
        }
    };

    const filteredTasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!title.trim()) {
            setError('Task title cannot be empty');
            return;
        } 

        try {
            setError(null);

            if (editId) {
                await API.put(`/tasks/${editId}`, { title });
                setMessage('Task updated successfully');
                setEditId(null);
            } else {
                await API.post('/tasks', { title });
                setMessage('Task created successfully');

            }

            setTitle('');
            fetchTasks();

            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            setError('Something went wrong. Please try again.');
        }
    };

    const handleEdit = (task) => {
        setTitle(task.title || '');
        setEditId(task._id);
    };

    const handleDelete = async (id) => {
        try {
            await API.delete(`/tasks/${id}`);
            setMessage('Task deleted successfully');
            fetchTasks();

            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            setError('Failed to delete task.');
        }
    };

    return (
        <>
            <Navbar />

            <div className='container mt-5' >
                <h2 className='mb-4' >My Tasks</h2>

                
                    <input type="text"
                    className='form-control'
                    placeholder='Search tasks...'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                

                {message && (
                 <div className='alert alert-success'>{message}
                 </div> )}

                 {error && (
                    <div className='alert alert-danger'>{error}
                    </div> )}

                <form onSubmit={handleSubmit} className='mb-4'>
                    <div className='input-group' >
                        <input type="text"
                        className='form-control'
                        placeholder='Enter task title'
                        value={title}
                        onChange={(e) => setTitle(e.target.value)} 
                        />
                        <button className='btn btn-success' type='submit'>
                            {editId ? 'Update Task' : 'Add Task'}
                        </button>
                    </div> 
                </form>

                {loading ? (
                    <div className='text-center'>
                        <div className='spinner-border text-primary' role='status'></div>
                        <p>Loading tasks...</p>
                        </div>
                        ) :
                            filteredTasks.length === 0 ? (
                        <div className='text-center text-muted mt-5' >
                            <h5>No Tasks found.</h5>
                            <p>Create a new task to get started</p>
                        </div>

                    ) : (
                        <ul className='list-group'>
                            {filteredTasks.map((task) => (
                                <li
                                key={task._id}
                                className='list-group-item d-flex justify-content-between align-items-center'
                                >
                                    {task.title}
                                    <div>
                                    <button
                                    className='btn btn-primary btn-sm me-2'
                                    onClick={() => handleEdit(task)}
                                    >Edit</button>

                                    <button className='btn btn-danger btn-sm'
                                    onClick={() => handleDelete(task._id)}
                                    >Delete</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
            </div>
        </>
    );
}


export default Tasks;