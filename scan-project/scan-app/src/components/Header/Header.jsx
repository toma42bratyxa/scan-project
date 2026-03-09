import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import UserLimits from '../UserLimits/UserLimits'; 
import './Header.css';

import Logo from '../../assets/logo.jpg';
import LogoWhite from '../../assets/logo-footer.png'; 
import Avatar from '../../assets/avatar.jpg';

const Header = () => {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className={`header ${isMenuOpen ? 'menu-open' : ''}`}>
            <div className="container header-content">
                {/* Логотип в основной шапке */}
                <Link title="Главная" to="/" onClick={closeMenu}>
                    <img 
                        src={isMenuOpen ? LogoWhite : Logo} 
                        alt="СКАН" 
                        className="logo" 
                    />
                </Link>

                {/* Блок лимитов ТОЛЬКО для мобилки (виден когда меню ЗАКРЫТО) */}
                {user && !isMenuOpen && (
                    <div className="mobile-limits-wrapper">
                        <UserLimits />
                    </div>
                )}

                <div className={`burger-menu ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <nav className={`nav-container ${isMenuOpen ? 'open' : ''}`}>
                    <div className="nav-menu">
                        <Link to="/" onClick={closeMenu}>Главная</Link>
                        <Link to="/tariffs" onClick={closeMenu}>Тарифы</Link>
                        <Link to="/faq" onClick={closeMenu}>FAQ</Link>
                    </div>

                    <div className="auth-block">
                        {user ? (
                            <div className="header-user-section">
                                {/* Блок лимитов ТОЛЬКО для ПК */}
                                <div className="desktop-limits-wrapper">
                                    <UserLimits />
                                </div>
                                
                                <div className="user-profile">
                                    <div className="user-info">
                                        <span className="user-name">Илья К.</span>
                                        <button onClick={() => { logout(); closeMenu(); }} className="logout-btn">Выйти</button>
                                    </div>
                                    <img src={Avatar} alt="User" className="avatar" />
                                </div>
                            </div>
                        ) : (
                            /*Ссылки регистрации/входа */
                            <div className="auth-links">
                                <Link to="/register" className="register-link" onClick={closeMenu}>Зарегистрироваться</Link>
                                <div className="vertical-divider"></div>
                                <Link to="/login" className="login-link-btn" onClick={closeMenu}>Войти</Link>
                            </div>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;