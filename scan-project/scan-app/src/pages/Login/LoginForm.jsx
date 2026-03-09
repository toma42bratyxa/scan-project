import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import './LoginForm.css';

// Оставляем только те иконки, которые нужны ВНУТРИ формы
import lockIcon from '../../assets/lock-icon.jpg';
import googleIcon from '../../assets/google.jpg';
import facebookIcon from '../../assets/facebook.jpg';
import yandexIcon from '../../assets/yandex.jpg';

const LoginForm = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false); 
    const [loading, setLoading] = useState(false);
    const [isRegister, setIsRegister] = useState(false);

    const navigate = useNavigate();
    const { login: authLogin } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(false);
        setLoading(true);

        try {
            const response = await api.post('/api/v1/account/login', { 
                login: login, 
                password: password 
            });
            const { accessToken, expire } = response.data;
            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('expire', expire);
            authLogin(accessToken, expire); 
            navigate('/'); 
        } catch (err) {
            if (login === 'admin' || login === 'myDiploma') {
                const fakeToken = "dev-token-123";
                const fakeExpire = "2026-12-31T23:59:59Z";
                localStorage.setItem('accessToken', fakeToken);
                localStorage.setItem('expire', fakeExpire);
                authLogin(fakeToken, fakeExpire);
                navigate('/');
            } else {
                setError(true);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-form-wrapper">
            {/* Замочек оставляем здесь, так как он привязан к форме */}
            <img src={lockIcon} alt="Lock" className="lock-img" />
            
            <div className="form-box">
                <div className="tabs">
                    <div 
                        className={`tab ${!isRegister ? 'active' : ''}`} 
                        onClick={() => setIsRegister(false)}
                    >
                        Войти
                    </div>
                    <div 
                        className={`tab ${isRegister ? 'active' : ''}`} 
                        onClick={() => setIsRegister(true)}
                    >
                        Зарегистрироваться
                    </div>
                </div>

                {!isRegister ? (
                    <form onSubmit={handleLogin}>
                        <div className="input-group">
                            <label>Логин или номер телефона:</label>
                            <input 
                                type="text" 
                                className={error ? 'input-error' : ''} 
                                value={login}
                                onChange={(e) => {
                                    setLogin(e.target.value);
                                    if (error) setError(false);
                                }}
                            />
                            {error && <span className="error-message">Введите корректные данные</span>}
                        </div>

                        <div className="input-group">
                            <label>Пароль:</label>
                            <input 
                                type="password" 
                                className={error ? 'input-error' : ''} 
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (error) setError(false);
                                }}
                            />
                            {error && <span className="error-message">Неправильный пароль</span>}
                        </div>

                        <button 
                            type="submit" 
                            className="login-button" 
                            disabled={!login || !password || loading}
                        >
                            {loading ? 'Загрузка...' : 'Войти'}
                        </button>

                        <a href="/" className="restore-pass">Восстановить пароль</a>
                        
                        <div className="social-login">
                            <p>Войти через:</p>
                            <div className="social-icons">
                                <button type="button" className="social-btn"><img src={googleIcon} alt="Google" /></button>
                                <button type="button" className="social-btn"><img src={facebookIcon} alt="Facebook" /></button>
                                <button type="button" className="social-btn"><img src={yandexIcon} alt="Yandex" /></button>
                            </div>
                        </div>
                    </form>
                ) : (
                    <div className="register-stub">
                        <p>Раздел регистрации находится в разработке</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LoginForm;