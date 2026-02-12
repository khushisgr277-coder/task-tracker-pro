import React, { memo } from 'react';

const Task = ({ task, onToggle, onDelete }) => {
    return (
        <div
            className={`task-item ${task.completed ? 'completed' : ''}`}
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                marginBottom: '0.75rem',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '12px',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border-color)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                opacity: task.completed ? 0.7 : 1,
                transform: task.completed ? 'scale(0.98)' : 'scale(1)',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                <button
                    onClick={() => onToggle(task.id)}
                    aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                    style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        border: `2px solid ${task.completed ? 'var(--accent-color)' : 'var(--text-secondary)'}`,
                        backgroundColor: task.completed ? 'var(--accent-color)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s ease',
                        flexShrink: 0,
                    }}
                >
                    {task.completed && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    )}
                </button>

                <span style={{
                    fontSize: '1rem',
                    fontWeight: 400,
                    color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                    textDecoration: task.completed ? 'line-through' : 'none',
                    transition: 'all 0.3s ease',
                    wordBreak: 'break-word',
                }}>
                    {task.text}
                </span>
            </div>

            <button
                onClick={() => onDelete(task.id)}
                aria-label="Delete task"
                className="delete-btn"
                style={{
                    padding: '0.5rem',
                    borderRadius: '8px',
                    color: 'var(--text-secondary)',
                    backgroundColor: 'transparent',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#fee2e2'; // Light red path
                    e.currentTarget.style.color = '#ef4444'; // Red-500
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                </svg>
            </button>
        </div>
    );
};

export default memo(Task);
