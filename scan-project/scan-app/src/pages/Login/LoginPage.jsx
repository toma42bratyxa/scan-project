import React from 'react';
import LoginForm from './LoginForm';
import './LoginPage.css';
import CharactersImg from '../../assets/characters-with-key.jpg';

const LoginPage = () => {
    return (
        <div className="login-page container">
            <div className="login-container">
                
                {/* Группируем заголовок и картинку для стабильности на ПК */}
                <div className="login-content-left">
                    <div className="login-left">
                        <h1 className="login-title">
                            Для оформления подписки на тариф, необходимо авторизоваться.
                        </h1>
                    </div>
                    
                    {/* На ПК картинка будет внутри этого же блока под текстом */}
                    <img 
                        src={CharactersImg} 
                        alt="Characters with key" 
                        className="key-illustration" 
                    />
                </div>
                
                {/* Блок с формой (на ПК всегда справа) */}
                <div className="login-right">
                    <LoginForm />
                </div>

            </div>
        </div>
    );
};

export default LoginPage;