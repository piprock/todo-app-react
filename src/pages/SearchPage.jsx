import { useContext, useState } from 'react';
import { TasksContext } from '../TasksContext';
import TaskList from '../components/TaskList';

const SearchPage = () => {
    const { tasks } = useContext(TasksContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchBy, setSearchBy] = useState('title');
    const [selectedPriority, setSelectedPriority] = useState('');

    const getFilteredTasks = () => {
        if (!searchTerm && !selectedPriority) return [];

        return tasks.filter(task => {
            let matchesSearch = true;
            let matchesPriority = true;

            if (searchTerm) {
                switch(searchBy) {
                    case 'title':
                        matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
                        break;
                    case 'description':
                        matchesSearch = task.description.toLowerCase().includes(searchTerm.toLowerCase());
                        break;
                    case 'tags':
                        matchesSearch = task.tags.some(tag => 
                            tag.toLowerCase().includes(searchTerm.toLowerCase())
                        );
                        break;
                    default:
                        matchesSearch = true;
                }
            }

            if (selectedPriority) {
                matchesPriority = task.priority === selectedPriority;
            }

            return matchesSearch && matchesPriority;
        });
    };

    const filteredTasks = getFilteredTasks();

    return (
        <div className="container">
            <h1 className="mb-4">Пошук справ</h1>

            <div className="card mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-4">
                            <label className="form-label">Шукати за</label>
                            <select
                                className="form-select"
                                value={searchBy}
                                onChange={(e) => setSearchBy(e.target.value)}
                            >
                                <option value="title">Назвою</option>
                                <option value="description">Описом</option>
                                <option value="tags">Тегами</option>
                            </select>
                        </div>

                        <div className="col-md-5">
                            <label className="form-label">Пошуковий запит</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Введіть текст для пошуку..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="col-md-3">
                            <label className="form-label">Пріоритет</label>
                            <select
                                className="form-select"
                                value={selectedPriority}
                                onChange={(e) => setSelectedPriority(e.target.value)}
                            >
                                <option value="">Всі</option>
                                <option value="low">Низький</option>
                                <option value="medium">Середній</option>
                                <option value="high">Високий</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {searchTerm || selectedPriority ? (
                <>
                    <p className="text-muted">Знайдено: {filteredTasks.length} справ</p>
                    <TaskList tasks={filteredTasks} />
                </>
            ) : (
                <div className="alert alert-info">
                    Введіть пошуковий запит або виберіть пріоритет
                </div>
            )}
        </div>
    );
};

export default SearchPage;
