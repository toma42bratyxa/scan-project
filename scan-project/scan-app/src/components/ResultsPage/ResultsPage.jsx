import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './ResultsPage.css';
import SpinnerIcon from '../../assets/spinner-icon.png'; 

const summaryData = [
    { date: '10.09.2021', total: 5, risks: 0 },
    { date: '13.09.2021', total: 2, risks: 0 },
    { date: '17.09.2021', total: 6, risks: 0 },
    { date: '20.09.2021', total: 8, risks: 2 },
    { date: '12.10.2021', total: 1, risks: 0 },
    { date: '15.10.2021', total: 10, risks: 2 },
    { date: '16.10.2021', total: 4, risks: 0 },
    { date: '17.10.2021', total: 3, risks: 0 },
    { date: '18.10.2021', total: 7, risks: 1 },
];

const ResultsPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const scrollRef = useRef(null);
    const searchData = location.state;

    // --- Логика перетаскивания девушки ---
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const isDragging = useRef(false);
    const offset = useRef({ x: 0, y: 0 });

    const handleMouseDown = (e) => {
        isDragging.current = true;
        offset.current = {
            x: e.clientX - position.x,
            y: e.clientY - position.y
        };
    };

    const handleMouseMove = (e) => {
        if (!isDragging.current) return;
        setPosition({
            x: e.clientX - offset.current.x,
            y: e.clientY - offset.current.y
        });
    };

    const handleMouseUp = () => {
        isDragging.current = false;
    };

    // --- Логика работы стрелок таблицы ---
    const handleScroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = 200; 
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 3000); 
        return () => clearTimeout(timer);
    }, [searchData, navigate]);

    return (
        <div className="results-page container" onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}>
            {/* ВЕРХНИЙ БЛОК: Текст и Девушка */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>ИЩЕМ. СКОРО <br/> БУДУТ РЕЗУЛЬТАТЫ</h1>
                        <p>Поиск может занять некоторое время, <br/> просим сохранять терпение.</p>
                    </div>
                    <div 
                        className="hero-image draggable-container"
                        onMouseDown={handleMouseDown}
                        style={{
                            transform: `translate(${position.x}px, ${position.y}px)`,
                            cursor: isDragging.current ? 'grabbing' : 'grab'
                        }}
                    >
                        <img 
                            src={require('../../assets/loading-woman.png')} 
                            alt="Loading" 
                            draggable="false" 
                        />
                    </div>
                </div>
            </section>

            {/* СЕКЦИЯ С ТАБЛИЦЕЙ */}
            <section className="summary-section">
                <div className="summary-container-wide">
                    <h2>ОБЩАЯ СВОДКА</h2>
                    <p className="found-count">Найдено 4 221 вариантов</p>
                    
                    <div className="summary-slider-outer">
                        <button className="slider-arrow left" onClick={() => handleScroll('left')}>{'<'}</button>
                        
                        <div className="summary-table">
                            <div className="summary-table-header">
                                <div className="summary-cell header-label">Период</div>
                                <div className="summary-cell header-label">Всего</div>
                                <div className="summary-cell header-label">Риски</div>
                            </div>
                            
                            <div className="summary-table-content">
                                {loading ? (
                                    <div className="inner-loader">
                                        <img src={SpinnerIcon} alt="loading" className="loading-spinner-img" />
                                        <p>Загружаем данные</p>
                                    </div>
                                ) : (
                                    <div className="summary-data-scroll" ref={scrollRef}>
                                        {summaryData.map((item, i) => (
                                            <div className="summary-column" key={i}>
                                                <div className="summary-cell">{item.date}</div>
                                                <div className="summary-cell">{item.total}</div>
                                                <div className="summary-cell">{item.risks}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        <button className="slider-arrow right" onClick={() => handleScroll('right')}>{'>'}</button>
                    </div>
                </div>
            </section>

            {/* СПИСОК ДОКУМЕНТОВ */}
            {!loading && (
                <section className="articles-section">
                    <div className="articles-container">
                        <h2>СПИСОК ДОКУМЕНТОВ</h2>
                        <div className="articles-grid">
                            
                            {/* Карточка 1 */}
                            <div className="article-card">
                                <div className="article-meta">
                                    <span className="article-date">13.09.2021</span>
                                    <a href="https://kp.ru" className="article-source" target="_blank" rel="noreferrer">
                                        Комсомольская правда KP.RU
                                    </a>
                                </div>
                                <h3 className="article-title">Скиллфэктори - лучшая онлайн-школа для будущих айтишников</h3>
                                <div className="article-tag">Технические новости</div>
                                
                                <div className="article-image">
                                    <img src={require('../../assets/article1.png')} alt="Article" />
                                </div>
                                
                                <p className="article-text">
                                    SkillFactory — школа для всех, кто хочет изменить свою карьеру и жизнь.
                                    С 2016 года обучение прошли 20 000+ человек из 40 стран с 4 континентов, самому взрослому студенту сейчас 86 лет.
                                    Выпускники работают в Сбере, Cisco, Bayer, Nvidia, МТС, Ростелекоме, Mail.ru, Яндексе, Ozon и других топовых компаниях.
                                    <br /><br />
                                    Принципы SkillFactory: акцент на практике, забота о студентах и ориентир на трудоустройство.
                                    80% обучения — выполнение упражнений и реальных проектов.
                                    Каждого студента поддерживают менторы, 2 саппорт-линии и комьюнити курса. 
                                    А карьерный центр помогает составить резюме, подготовиться к собеседованиям и познакомиться с IT-рекрутерами.
                                </p>
                                
                                <div className="article-footer">
                                    <button className="read-more-btn">Читать в источнике</button>
                                    <span className="word-count">2 543 слова</span>
                                </div>
                            </div>

                            {/* Карточка 2 */}
                            <div className="article-card">
                                <div className="article-meta">
                                    <span className="article-date">20.10.2021</span>
                                    <a href="#" className="article-source">VC.RU</a>
                                </div>
                                <h3 className="article-title">Работа в Data Science в 2022 году: тренды, навыки и обзор специализаций</h3>
                                <div className="article-tag">Технические новости</div>
                                
                                <div className="article-image">
                                    <img src={require('../../assets/article2.png')} alt="Article" />
                                </div>
                                
                                <p className="article-text">
                                    Кто такой Data Scientist и чем он занимается? 
                                    Data Scientist — это специалист, который работает с большими массивами данных, чтобы с их помощью решить задачи бизнеса. 
                                    Простой пример использования больших данных и искусственного интеллекта — умные ленты в социальных сетях.
                                    На основе ваших просмотров и лайков алгоритм выдает рекомендации с контентом, который может быть вам интересен.
                                    Эту модель создал и обучил дата-сайентист, и скорее всего, не один.
                                    <br /><br />
                                    В небольших компаниях и стартапах дата-сайентист делает все: собирает и очищает данные, создает математическую модель для их анализа, тестирует ее и презентует готовое решение бизнесу.
                                </p>
                                
                                <div className="article-footer">
                                    <button className="read-more-btn">Читать в источнике</button>
                                    <span className="word-count">3 233 слова</span>
                                </div>
                            </div>

                        </div>
                        
                        <div className="show-more-container">
                            <button className="show-more-btn">Показать больше</button>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default ResultsPage;