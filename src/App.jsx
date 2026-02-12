import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import './index.css';

function App() {
    const [tasks, setTasks] = useState(() => {
        // Initial state from localStorage or sample data
        const saved = localStorage.getItem('tasks');
        if (saved) return JSON.parse(saved);

        return [
            { id: 1, text: '🚀 Build Task Tracker Pro', completed: true },
            { id: 2, text: '🌙 Implement Dark Mode', completed: true },
            { id: 3, text: '✨ Add glassmorphism effects', completed: false },
            { id: 4, text: '📱 Make it fully responsive', completed: false }
        ];
    });

    const [inputValue, setInputValue] = useState('');

    // Dark mode state - defaulting to system preference or false
    const [darkMode, setDarkMode] = useState(() => {
        const savedMode = localStorage.getItem('darkMode');
        return savedMode ? JSON.parse(savedMode) : window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    // Effect to apply dark mode class to document
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
        localStorage.setItem('darkMode', JSON.stringify(darkMode));
        console.log(`[Theme Change] Dark Mode is now: ${darkMode}`);
    }, [darkMode]);

    // Effect to log tasks state changes and persist to localStorage
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        console.log('[Tasks Update] Current Tasks:', tasks);
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const newTask = {
            id: Date.now(),
            text: inputValue,
            completed: false
        };

        setTasks(prev => [newTask, ...prev]);
        setInputValue('');
    };

    const toggleTask = (id) => {
        setTasks(prev => prev.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    return (
        <div className="app-container" style={{
            width: '100%',
            maxWidth: '600px',
            margin: '0 auto',
            padding: '2rem 1.5rem',
            transition: 'all 0.3s ease'
        }}>
            {/* Header Section */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2.5rem'
            }}>
                <div>
                    <h1 style={{
                        fontSize: '2rem',
                        fontWeight: 700,
                        letterSpacing: '-0.025em',
                        marginBottom: '0.25rem'
                    }}>
                        Task Tracker
                    </h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Stay organized, stay focused.
                    </p>
                </div>

                <button
                    onClick={() => setDarkMode(!darkMode)}
                    aria-label="Toggle Dark Mode"
                    style={{
                        padding: '0.75rem',
                        borderRadius: '12px',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        boxShadow: 'var(--shadow-sm)',
                        border: '1px solid var(--border-color)',
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                    {darkMode ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="5"></circle>
                            <line x1="12" y1="1" x2="12" y2="3"></line>
                            <line x1="12" y1="21" x2="12" y2="23"></line>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                            <line x1="1" y1="12" x2="3" y2="12"></line>
                            <line x1="21" y1="12" x2="23" y2="12"></line>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                        </svg>
                    ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                    )}
                </button>
            </header>

            {/* Input Section */}
            <form onSubmit={addTask} style={{
                display: 'flex',
                gap: '0.75rem',
                marginBottom: '2rem',
                position: 'relative'
            }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="What needs to be done?"
                    style={{
                        flex: 1,
                        padding: '1rem 1.25rem',
                        borderRadius: '12px',
                        border: '2px solid transparent',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        fontSize: '1rem',
                        boxShadow: 'var(--shadow-sm)',
                        transition: 'all 0.2s ease',
                    }}
                    onFocus={(e) => {
                        e.target.style.borderColor = 'var(--accent-color)';
                        e.target.style.boxShadow = '0 0 0 4px rgba(99, 102, 241, 0.1)';
                    }}
                    onBlur={(e) => {
                        e.target.style.borderColor = 'transparent';
                        e.target.style.boxShadow = 'var(--shadow-sm)';
                    }}
                />
                <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    style={{
                        padding: '0 1.5rem',
                        borderRadius: '12px',
                        backgroundColor: 'var(--accent-color)',
                        color: '#fff',
                        fontWeight: 600,
                        fontSize: '1rem',
                        letterSpacing: '0.025em',
                        boxShadow: 'var(--shadow-lg)',
                        opacity: inputValue.trim() ? 1 : 0.7,
                        cursor: inputValue.trim() ? 'pointer' : 'default',
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                        if (inputValue.trim()) e.currentTarget.style.backgroundColor = 'var(--accent-hover)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--accent-color)';
                    }}
                >
                    Add
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>
            </form>

            {/* Task List Section */}
            <main>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem',
                    padding: '0 0.5rem'
                }}>
                    <h2 style={{
                        fontSize: '1.125rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)'
                    }}>
                        Tasks <span style={{
                            backgroundColor: 'var(--bg-secondary)',
                            padding: '0.125rem 0.5rem',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            marginLeft: '0.5rem',
                            color: 'var(--accent-color)',
                            border: '1px solid var(--border-color)'
                        }}>{tasks.length}</span>
                    </h2>
                    {tasks.some(t => t.completed) && (
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            {tasks.filter(t => t.completed).length} completed
                        </span>
                    )}
                </div>

                <TaskList
                    tasks={tasks}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                />
            </main>
        </div>
    );
}

export default App;
