import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TasksProvider } from './TasksContext';

import Navbar from './components/Navbar';

import HomePage from './pages/HomePage';
import TasksPage from './pages/TasksPage';
import TaskFormPage from './pages/TaskFormPage';
import ProjectsPage from './pages/ProjectsPage';
import SearchPage from './pages/SearchPage';

function App() {
    return (
        <TasksProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/tasks" element={<TasksPage />} />
                    <Route path="/tasks/new" element={<TaskFormPage />} />
                    <Route path="/tasks/:id/edit" element={<TaskFormPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/search" element={<SearchPage />} />
                </Routes>
            </BrowserRouter>
        </TasksProvider>
    );
}

export default App;
