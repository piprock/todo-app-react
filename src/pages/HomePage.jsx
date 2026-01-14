import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TasksContext } from '../TasksContext';

const HomePage = () => {
    const { tasks, projects } = useContext(TasksContext);

    const today = new Date().toISOString().split('T')[0];
    const todayTasks = tasks.filter(task => task.date?.startsWith(today));

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <h1 className="mb-4">Ласкаво просимо до Trello Killer</h1>
                    
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <h2 className="display-4">{tasks.length}</h2>
                                    <p className="text-muted">Всього справ</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-md-4 mb-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <h2 className="display-4">{todayTasks.length}</h2>
                                    <p className="text-muted">Справ на сьогодні</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-md-4 mb-3">
                            <div className="card">
                                <div className="card-body text-center">
                                    <h2 className="display-4">{projects.length}</h2>
                                    <p className="text-muted">Проектів</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4">
                        <Link to="/tasks" className="btn btn-primary btn-lg me-2">Переглянути справи</Link>
                        <Link to="/tasks/new" className="btn btn-success btn-lg">Додати справу</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
