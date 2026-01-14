import { useContext, useState } from 'react';
import { TasksContext } from '../TasksContext';

const ProjectsPage = () => {
    const { projects, setProjects, tasks } = useContext(TasksContext);
    const [newProjectName, setNewProjectName] = useState('');

    const handleAddProject = (e) => {
        e.preventDefault();
        if (!newProjectName.trim()) return;

        const newProject = {
            id: Date.now().toString(),
            name: newProjectName
        };

        setProjects([...projects, newProject]);
        setNewProjectName('');
    };

    const handleDeleteProject = (id) => {
        setProjects(projects.filter(p => p.id !== id));
    };

    const getProjectTaskCount = (projectId) => {
        return tasks.filter(t => t.projectId === projectId).length;
    };

    return (
        <div className="container">
            <h1 className="mb-4">Проекти</h1>

            <div className="card mb-4">
                <div className="card-body">
                    <form onSubmit={handleAddProject} className="d-flex gap-2">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Назва нового проекту"
                            value={newProjectName}
                            onChange={(e) => setNewProjectName(e.target.value)}/>
                        <button type="submit" className="btn btn-success">Додати</button>
                    </form>
                </div>
            </div>

            <div className="row">
                {projects.map(project => (
                    <div key={project.id} className="col-md-4 mb-3">
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title">{project.name}</h5>
                                <p className="text-muted">
                                    {getProjectTaskCount(project.id)} справ
                                </p>
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDeleteProject(project.id)}>
                                    Видалити
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {projects.length === 0 && (
                <div className="alert alert-info">
                    Поки що немає проектів. Створіть свій перший проект!
                </div>
            )}
        </div>
    );
};

export default ProjectsPage;
