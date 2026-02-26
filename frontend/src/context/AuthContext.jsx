import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [watchlistCount, setWatchlistCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            fetchWatchlistCount();
        }
        setLoading(false);
    }, []);

    const fetchWatchlistCount = async () => {
        try {
            const { data } = await api.get('/watchlist');
            setWatchlistCount(data.length);
        } catch (error) {
            console.error(error);
        }
    };

    const login = async (email, password) => {
        const { data } = await api.post('/auth/login', { email, password });
        localStorage.setItem('user', JSON.stringify(data));
        setUser(data);
        await fetchWatchlistCount();
        return data;
    };

    const register = async (name, email, password) => {
        const { data } = await api.post('/auth/register', { name, email, password });
        localStorage.setItem('user', JSON.stringify(data));
        setUser(data);
        setWatchlistCount(0);
        return data;
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setWatchlistCount(0);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, watchlistCount, fetchWatchlistCount, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
