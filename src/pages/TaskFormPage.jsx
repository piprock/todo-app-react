import { useContext, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TasksContext } from '../TasksContext';

const TaskFormPage = () => {
    const { tasks, dispatch, projects } = useContext(TasksContext);
    const navigate = useNavigate();
    const { id } = useParams();
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        tags: '',
        priority: 'medium',
        projectId: ''
    });

    useEffect(() => {
        if (id) {
            const task = tasks.find(t => t.id === id);
            if (task) {
                setFormData({
                    ...task,
                    tags: task.tags.join(', ')
                });
            }
        }
    }, [id, tasks]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const task = {
            id: id || Date.now().toString(),
            title: formData.title,
            description: formData.description,
            date: formData.date,
            tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
            priority: formData.priority,
            projectId: formData.projectId || null
        };

        if (id) {
            dispatch({ type: 'UPDATE', id, task });
        } else {
            dispatch({ type: 'ADD', task });
        }

        navigate('/tasks');
    };

    return (
        <div className="container">
            <h1 className="mb-4">{id ? 'Редагувати справу' : 'Додати справу'}</h1>
            
            <div className="card">
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                            <label className="form-label">Назва справи *</label>
                            <input
                                type="text"
                                className="form-control"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Опис</label>
                            <textarea
                                className="form-control"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Дата/час виконання</label>
                            <input
                                type="datetime-local"
                                className="form-control"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Теги (через кому)</label>
                            <input
                                type="text"
                                className="form-control"
                                name="tags"
                                value={formData.tags}
                                onChange={handleChange}
                                placeholder="робота, навчання, особисте"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Пріоритет</label>
                            <select
                                className="form-select"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                            >
                                <option value="low">Низький</option>
                                <option value="medium">Середній</option>
                                <option value="high">Високий</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Проект</label>
                            <select
                                className="form-select"
                                name="projectId"
                                value={formData.projectId}
                                onChange={handleChange}
                            >
                                <option value="">Без проекту</option>
                                {projects.map(project => (
                                    <option key={project.id} value={project.id}>
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-primary">
                                {id ? 'Зберегти' : 'Додати'}
                            </button>
                            <button 
                                type="button" 
                                className="btn btn-secondary"
                                onClick={() => navigate('/tasks')}
                            >
                                Скасувати
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TaskFormPage;
