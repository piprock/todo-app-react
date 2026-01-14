import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
            <div className="container">
                <Link className="navbar-brand" to="/">Trello Killer</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Головна</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/tasks">Справи</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/projects">Проекти</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/search">Пошук</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
