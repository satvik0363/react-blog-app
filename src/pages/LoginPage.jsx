import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function validate(username, password) {
    const errors = {};
    if (!username.trim()) {
        errors.username = 'Username is required!!';
    } else if (username.trim().length < 3) {
        errors.username = 'Username has to be at least 3 characters!!';
    }

    if (!password) {
        errors.password = 'Password is required!!';
    } else if (password.length < 6) {
        errors.password = 'Password has to be at least 6 characters!!';
    }
    return errors;
}

export default function LoginPage() {
    const { user, isAuthenticated, login, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const redirectTo = location.state?.from;

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});
    const [loginError, setLoginError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setLoginError('');

        const errors = validate(username, password);
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        if (login(username, password)) {
            navigate(redirectTo || '/posts', { replace: true });
        } else {
            setLoginError('Invalid username or password.');
            setPassword('');
        }
    }

    if (isAuthenticated) {
        return (
            <section className="post-card login-card">
                <h2 className="post-title">You are logged in</h2>
                <p className="post-meta">
                    Signed in as <strong>{user.username}</strong>
                </p>
                <div className="btn-group">
                    <Link to="/posts" className="btn btn-primary">Go to Blog</Link>
                    <button type="button" className="btn btn-secondary" onClick={logout}>
                        Log Out
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section className="post-card login-card">
            <h2 className="post-title">Login</h2>
            <p className="post-meta">Sign in to read every post and to comment</p>

            {redirectTo && <p className="info-msg">Log in to continue.</p>}
            {loginError && <p className="error-msg login-error">{loginError}</p>}

            <form className="login-form" onSubmit={handleSubmit} noValidate>
                <label htmlFor="login-username">Username</label>
                <input
                    id="login-username"
                    type="text"
                    autoComplete="username"
                    className={`comment-input${fieldErrors.username ? ' input-invalid' : ''}`}
                    placeholder="Your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    aria-invalid={!!fieldErrors.username}
                    aria-describedby={fieldErrors.username ? 'login-username-error' : undefined}
                />
                {fieldErrors.username && (
                    <span id="login-username-error" className="field-error">{fieldErrors.username}</span>
                )}

                <label htmlFor="login-password">Password</label>
                <input
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    className={`comment-input${fieldErrors.password ? ' input-invalid' : ''}`}
                    placeholder="Your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={!!fieldErrors.password}
                    aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
                />
                {fieldErrors.password && (
                    <span id="login-password-error" className="field-error">{fieldErrors.password}</span>
                )}

                <button type="submit" className="submit-btn">Log In</button>
            </form>

            <div className="login-hint">
                <h4>Guest access</h4>
                <p>Use this account to explore the full page:</p>
                <p>Username: <code>guest</code> · Password: <code>guest123</code></p>
            </div>
        </section>
    );
}
