import { useState } from 'react';
import { AuthContext } from './AuthContext';

const STORAGE_KEY = 'blogUser';

const DEMO_USERS = [
    { username: 'satvik', password: 'password123', name: 'Satvik' },
    { username: 'guest', password: 'guest123', name: 'Guest Reader' },
];

function loadStoredUser() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : null;
    } catch {
        return null;
    }
}

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(loadStoredUser);

    function login(username, password) {
        const match = DEMO_USERS.find(
            (u) => u.username === username.trim().toLowerCase() && u.password === password
        );
        if (!match) return false;

        const loggedInUser = { username: match.username, name: match.name };
        setUser(loggedInUser);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));
        } catch {
            // Storage is not available so the login can only  last until the page is refreshed.
        }
        return true;
    }

    function logout() {
        setUser(null);
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch {
            // Nothing to clear
        }
    }

    const value = { user, isAuthenticated: !!user, login, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
