import React, { useState } from 'react';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState('all'); // all, active, completed

    // Add new todo
    const addTodo = () => {
        if (inputValue.trim()) {
            const newTodo = {
                id: Date.now(),
                text: inputValue,
                completed: false
            };
            setTodos([...todos, newTodo]);
            setInputValue('');
        }
    };

    // Delete todo
    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    // Toggle complete status
    const toggleComplete = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    // Filter todos based on current filter
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true; // 'all'
    });

    // Calculate statistics
    const totalTodos = todos.length;
    const activeTodos = todos.filter(todo => !todo.completed).length;
    const completedTodos = todos.filter(todo => todo.completed).length;

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px' }}>
            <h1>Todo List</h1>
            
            {/* Add Todo Input */}
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Add new todo..."
                    style={{
                        padding: '10px',
                        marginRight: '10px',
                        width: '70%',
                        border: '1px solid #ddd',
                        borderRadius: '4px'
                    }}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                />
                <button
                    onClick={addTodo}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Add
                </button>
            </div>

            {/* Filter Buttons */}
            <div style={{ marginBottom: '20px' }}>
                <button
                    onClick={() => setFilter('all')}
                    style={{
                        backgroundColor: filter === 'all' ? '#007bff' : '#6c757d',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        marginRight: '5px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    All ({totalTodos})
                </button>
                <button
                    onClick={() => setFilter('active')}
                    style={{
                        backgroundColor: filter === 'active' ? '#007bff' : '#6c757d',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        marginRight: '5px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Active ({activeTodos})
                </button>
                <button
                    onClick={() => setFilter('completed')}
                    style={{
                        backgroundColor: filter === 'completed' ? '#007bff' : '#6c757d',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Completed ({completedTodos})
                </button>
            </div>

            {/* Todo List */}
            <div>
                {filteredTodos.map(todo => (
                    <div
                        key={todo.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '10px',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            marginBottom: '8px',
                            backgroundColor: todo.completed ? '#f8f9fa' : 'white'
                        }}
                    >
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleComplete(todo.id)}
                            style={{ marginRight: '10px' }}
                        />
                        <span
                            style={{
                                flex: 1,
                                textDecoration: todo.completed ? 'line-through' : 'none',
                                color: todo.completed ? '#6c757d' : 'inherit'
                            }}
                        >
                            {todo.text}
                        </span>
                        <button
                            onClick={() => deleteTodo(todo.id)}
                            style={{
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                padding: '5px 10px',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '12px'
                            }}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>

            {/* Statistics */}
            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e9ecef', borderRadius: '4px' }}>
                <h3>Statistics</h3>
                <p>Total Todos: {totalTodos}</p>
                <p>Active Todos: {activeTodos}</p>
                <p>Completed Todos: {completedTodos}</p>
            </div>
        </div>
    );
};

export default TodoList;