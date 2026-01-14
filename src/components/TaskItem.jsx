import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TasksContext } from '../TasksContext';

const TaskItem = ({ task }) => {
    const { dispatch, projects } = useContext(TasksContext);

    const handleDelete = () => {
        if (window.confirm('Видалити цю справу?')) {
            dispatch({ type: 'DELETE', id: task.id });
        }
    };

    const getPriorityBadge = () => {
        const colors = {
            low: 'bg-success',
            medium: 'bg-warning',
            high: 'bg-danger'
        };
        const labels = {
            low: 'Низький',
            medium: 'Середній',
            high: 'Високий'
        };
        return (
            <span className={`badge ${colors[task.priority]}`}>
                {labels[task.priority]}
            </span>
        );
    };

    const getProjectName = () => {
        if (!task.projectId) return null;
        const project = projects.find(p => p.id === task.projectId);
        return project ? project.name : null;
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        return date.toLocaleString('uk-UA', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="col-md-6 col-lg-4 mb-3">
            <div className="card h-100">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title">{task.title}</h5>
                        {getPriorityBadge()}
                    </div>
                    
                    {task.description && (
                        <p className="card-text text-muted">{task.description}</p>
                    )}
                    
                    {task.date && (
                        <p className="small">
                            <strong>Дата:</strong> {formatDate(task.date)}
                        </p>
                    )}

                    {getProjectName() && (
                        <p className="small">
                            <strong>Проект:</strong> {getProjectName()}
                        </p>
                    )}

                    {task.tags && task.tags.length > 0 && (
                        <div className="mb-2">
                            {task.tags.map((tag, index) => (
                                <span key={index} className="badge bg-secondary me-1">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="d-flex gap-2 mt-3">
                        <Link 
                            to={`/tasks/${task.id}/edit`} 
                            className="btn btn-sm btn-primary"
                        >
                            Редагувати
                        </Link>
                        <button 
                            onClick={handleDelete}
                            className="btn btn-sm btn-danger"
                        >
                            Видалити
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskItem;
