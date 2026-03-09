import React, { createContext, useState, useContext, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // При загрузке проверяем, есть ли токен в браузере
        const token = localStorage.getItem('accessToken');
        if (token) {
            setUser({ token }); 
        }
        setLoading(false);
    }, []);

    const login = (token, expire) => {
        localStorage.setItem('accessToken', token);
        localStorage.setItem('tokenExpire', expire);
        setUser({ token });
    };

    const logout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('tokenExpire');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);