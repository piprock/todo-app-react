import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';

import { TasksContext } from '../TasksContext';

import TaskList from '../components/TaskList';

const TasksPage = () => {
    const { tasks } = useContext(TasksContext);
    const [filter, setFilter] = useState('all');

    const getFilteredTasks = () => {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
        switch(filter) {
            case 'day': {
                const tomorrow = new Date(today);
                tomorrow.setDate(tomorrow.getDate() + 1);
                return tasks.filter(task => {
                    const taskDate = new Date(task.date);
                    return taskDate >= today && taskDate < tomorrow;
                });
            }
            case 'week': {
                const weekLater = new Date(today);
                weekLater.setDate(weekLater.getDate() + 7);
                return tasks.filter(task => {
                    const taskDate = new Date(task.date);
                    return taskDate >= today && taskDate < weekLater;
                });
            }
            case 'month': {
                const monthLater = new Date(today);
                monthLater.setMonth(monthLater.getMonth() + 1);
                return tasks.filter(task => {
                    const taskDate = new Date(task.date);
                    return taskDate >= today && taskDate < monthLater;
                });
            }
            default:
                return tasks;
        }
    };

    const filteredTasks = getFilteredTasks();

    
    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Мої справи</h1>
                <Link to="/tasks/new" className="btn btn-success">+ Додати справу</Link>
            </div>

            <div className="btn-group mb-4" role="group">
                <button 
                    className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setFilter('all')}>
                    Всі
                </button>
                <button 
                    className={`btn ${filter === 'day' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setFilter('day')}>
                    На день
                </button>
                <button 
                    className={`btn ${filter === 'week' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setFilter('week')}>
                    На тиждень
                </button>
                <button 
                    className={`btn ${filter === 'month' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setFilter('month')}>
                    На місяць
                </button>
            </div>

            <TaskList tasks={filteredTasks} />
        </div>
    );
};

export default TasksPage;
