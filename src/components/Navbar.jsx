import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navPostIds = [1, 2, 3, 4, 5];

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/');
    }

    return (
        <nav className="navbar">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/posts" end>Blog</NavLink>
            {navPostIds.map((id) => (
                <NavLink key={id} to={`/posts/${id}`}>
                    Post {id}
                </NavLink>
            ))}
            <NavLink to="/contact">Contact</NavLink>
            {isAuthenticated ? (
                <>
                    <span className="nav-user">Hello, {user.username}</span>
                    <button type="button" className="nav-logout" onClick={handleLogout}>
                        Log Out
                    </button>
                </>
            ) : (
                <NavLink to="/login">Login</NavLink>
            )}
        </nav>
    );
}
export default Navbar;
