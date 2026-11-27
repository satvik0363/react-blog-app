import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('Auth must be used isnide a provider');
    }
    return context;
}
