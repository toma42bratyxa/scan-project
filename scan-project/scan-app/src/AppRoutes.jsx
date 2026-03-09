import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import MainPage from './pages/Main/MainPage'; 
import LoginPage from './pages/Login/LoginPage'; 
import SearchPage from './components/SearchPage/SearchPage';
// ДОБАВЛЯЕМ ИМПОРТ:
import ResultsPage from './components/ResultsPage/ResultsPage'; 
import { useAuth } from './context/AuthContext';

const AppRoutes = () => {
    const { user } = useAuth();

    return (
        <Routes>
            {/* Главная страница */}
            <Route path="/" element={<MainPage />} />
            
            {/* Страница логина */}
            <Route path="/login" element={<LoginPage />} />
            
            {/* Страница поиска */}
            <Route 
                path="/search" 
                element={user ? <SearchPage /> : <Navigate to="/login" />} 
            />

            {/* ДОБАВЛЯЕМ МАРШРУТ ДЛЯ ВЫДАЧИ */}
            <Route 
                path="/results" 
                element={user ? <ResultsPage /> : <Navigate to="/login" />} 
            />

            {/* Редирект на главную, если путь не найден */}
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
};

export default AppRoutes;