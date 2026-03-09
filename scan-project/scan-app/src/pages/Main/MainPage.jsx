import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../../context/AuthContext'; 
import './MainPage.css';

// Импорт ассетов
import guyIllustration from '../../assets/guy-illustration.png'; 
import mainHero from '../../assets/main-hero.jpg';
import watchIcon from '../../assets/watch.jpg';
import shieldIcon from '../../assets/shield.jpg';
import magnifierIcon from '../../assets/magnifier.jpg';
import bulbIcon from '../../assets/bulb.png';
import targetIcon from '../../assets/target.png';
import laptopIcon from '../../assets/laptop.png';

const MainPage = () => {
    const scrollRef = useRef(null);
    const navigate = useNavigate(); 
    const { user } = useAuth(); 

    // Функция прокрутки карусели
    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = 430; 
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    // Обработчик клика по кнопке
    const handleRequestData = () => {
        if (user) {
            navigate('/search'); // Переходим на страницу поиска, если юзер вошел
        }
    };

    return (
        <div className="main-page">
            {/* 1. СЕКЦИЯ HERO */}
            <section className="hero-section">
                <div className="hero-text">
                    <h1>Сервис по поиску публикаций о компании по его ИНН</h1>
                    <p>Комплексный анализ публикаций, получение данных в формате PDF на электронную почту.</p>
                    
                    {/* Кнопка показывается всегда, но работает только если есть user */}
                    {user && (
                        <button 
                            className="request-data-btn" 
                            onClick={handleRequestData}
                        >
                            Запросить данные
                        </button>
                    )}
                </div>
                <img src={mainHero} alt="Hero" className="hero-img" />
            </section>

            {/* ... ОСТАЛЬНОЙ КОД БЕЗ ИЗМЕНЕНИЙ (Почему именно мы, Карусель, Иллюстрация) ... */}
            
            <section className="why-us">
                <h2>Почему именно мы</h2>
                <div className="carousel-wrapper">
                    <button className="arrow-btn left" onClick={() => scroll('left')}>‹</button>
                    <div className="carousel" ref={scrollRef}>
                        <div className="carousel-item">
                            <img src={watchIcon} alt="Time" />
                            <p>Высокая и оперативная скорость обработки заявки</p>
                        </div>
                        <div className="carousel-item">
                            <img src={shieldIcon} alt="Shield" />
                            <p>Огромная комплексная база данных, обеспечивающая объективный ответ на запрос</p>
                        </div>
                        <div className="carousel-item">
                            <img src={magnifierIcon} alt="Search" />
                            <p>Защита конфиденциальных сведений, не подлежащих разглашению по федеральному законодательству</p>
                        </div>
                        <div className="carousel-item">
                            <img src={watchIcon} alt="Time" />
                            <p>Техническая поддержка 24/7 для всех клиентов</p>
                        </div>
                    </div>
                    <button className="arrow-btn right" onClick={() => scroll('right')}>›</button>
                </div>
            </section>

            <div className="main-illustration">
                <img src={guyIllustration} alt="Illustration" />
            </div>

            {/* 3. СЕКЦИЯ ТАРИФОВ */}
            <section className="tariffs-section">
                <h2>Наши тарифы</h2>
                <div className="tariffs-grid">
                    {/* Тариф Beginner - карточка подсвечена если юзер авторизован (имитация "Текущего тарифа") */}
                    <div className={`tariff-card beginner ${user ? 'current' : ''}`}>
                        <div className="tariff-header">
                            <img src={bulbIcon} alt="Beginner" className="tariff-icon" />
                            <div className="header-text">
                                <h3>Beginner</h3>
                                <p>Для небольшого исследования</p>
                            </div>
                        </div>
                        <div className="tariff-content">
                            {user && <div className="current-badge">Текущий тариф</div>}
                            <div className="price">799 ₽ <span>1 200 ₽</span></div>
                            <p>или 150 ₽/мес. при рассрочке на 24 мес.</p>
                            <div className="include-title">В тариф входит:</div>
                            <ul>
                                <li>Безлимитная история запросов</li>
                                <li>Безопасная сделка</li>
                                <li>Поддержка 24/7</li>
                            </ul>
                            <button className={`more-btn ${user ? 'active-btn' : ''}`}>
                                {user ? 'Перейти в личный кабинет' : 'Подробнее'}
                            </button>
                        </div>
                    </div>

                    {/* Тариф Pro */}
                    <div className="tariff-card pro">
                        <div className="tariff-header">
                            <img src={targetIcon} alt="Pro" className="tariff-icon" />
                            <div className="header-text">
                                <h3>Pro</h3>
                                <p>Для HR и фрилансеров</p>
                            </div>
                        </div>
                        <div className="tariff-content">
                            <div className="price">1 299 ₽ <span>2 600 ₽</span></div>
                            <p>или 279 ₽/мес. при рассрочке на 24 мес.</p>
                            <div className="include-title">В тариф входит:</div>
                            <ul>
                                <li>Все пункты тарифа Beginner</li>
                                <li>Экспорт истории</li>
                                <li>Рекомендации по приоритетам</li>
                            </ul>
                            <button className="more-btn">Подробнее</button>
                        </div>
                    </div>

                    {/* Тариф Business */}
                    <div className="tariff-card business">
                        <div className="tariff-header">
                            <img src={laptopIcon} alt="Business" className="tariff-icon" />
                            <div className="header-text">
                                <h3>Business</h3>
                                <p>Для корпоративных клиентов</p>
                            </div>
                        </div>
                        <div className="tariff-content">
                            <div className="price">2 379 ₽ <span>3 700 ₽</span></div>
                            <p style={{ visibility: 'hidden' }}>отступ</p>
                            <div className="include-title">В тариф входит:</div>
                            <ul>
                                <li>Все пункты тарифа Pro</li>
                                <li>Безлимитное количество запросов</li>
                                <li>Приоритетная поддержка</li>
                            </ul>
                            <button className="more-btn">Подробнее</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MainPage;