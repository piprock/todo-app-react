import { createContext, useReducer, useEffect, useState } from 'react';

export const TasksContext = createContext();

const tasksReducer = (state, action) => {
    switch(action.type) {
        case 'ADD':
            return [...state, action.task];
        case 'DELETE':
            return state.filter(t => t.id !== action.id);
        case 'UPDATE':
            return state.map(t => t.id === action.id ? action.task : t);
        case 'LOAD':
            return action.tasks;
        default:
            return state;
    }
};

export const TasksProvider = ({ children }) => {
    const [tasks, dispatch] = useReducer(tasksReducer, []);
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        const savedTasks = localStorage.getItem('tasks');
        const savedProjects = localStorage.getItem('projects');

        if (savedTasks) {
            dispatch({ type: 'LOAD', tasks: JSON.parse(savedTasks) });
        }
        if (savedProjects) {
            setProjects(JSON.parse(savedProjects));
        }
    }, []);

    useEffect(() => {
        if (tasks.length > 0) {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }
    }, [tasks]);

    useEffect(() => {
        if (projects.length > 0) {
            localStorage.setItem('projects', JSON.stringify(projects));
        }
    }, [projects]);

    return (
        <TasksContext.Provider value={{ tasks, dispatch, projects, setProjects }}>
            {children}
        </TasksContext.Provider>
    );
};
