import React from 'react';
import Task from './Task';

const TaskList = ({ tasks, onToggle, onDelete }) => {
    if (tasks.length === 0) {
        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4rem 1rem',
                    color: 'var(--text-secondary)',
                    textAlign: 'center',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px dashed var(--border-color)',
                    borderRadius: '16px',
                    animation: 'fadeIn 0.5s ease'
                }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem', opacity: 0.5 }}>
                    <path d="M12 20h9"></path>
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
                <p style={{ fontSize: '1.25rem', fontWeight: 500 }}>No tasks found</p>
                <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>Let's get productive! Add a new task above.</p>
            </div>
        );
    }

    return (
        <div className="task-list" style={{ marginTop: '1.5rem' }}>
            {tasks.map(task => (
                <Task
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default TaskList;
