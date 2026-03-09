import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchPage.css';
import RocketImg from '../../assets/the guy with the rocket.jpg'; 

const SearchPage = () => {
    const navigate = useNavigate();
    
    const [inn, setInn] = useState('');
    const [tonality, setTonality] = useState('any');
    const [limit, setLimit] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const validateInn = (value) => /^\d{10}$/.test(value);

    const isDevMode = inn.toUpperCase() === 'DEV';
    const isFormValid = isDevMode || (inn.trim() !== '' && startDate !== '' && endDate !== '');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (isDevMode) {
            navigate('/results', { state: { inn: "7710140679", limit: 10, isDev: true } });
            return;
        }

        const newErrors = {};
        if (!validateInn(inn)) newErrors.inn = "Введите корректные данные";
        if (!limit || limit === '' || limit < 1 || limit > 1000) newErrors.limit = "Обязательное поле";
        
        const start = new Date(startDate);
        const end = new Date(endDate);
        if (!startDate || !endDate || start > end) newErrors.date = "Введите корректные данные";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            // Имитируем ожидание перед переходом
            await new Promise(resolve => setTimeout(resolve, 600));
            navigate('/results', { 
                state: { inn, tonality, limit, startDate, endDate } 
            });
        } catch (err) {
            setErrors({ api: "Ошибка сервера" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="search-page container">
            <div className="search-header-content">
                <h1>Найдите необходимые <br /> данные в пару кликов.</h1>
                <p>Задайте параметры поиска. Чем больше заполните, тем точнее поиск</p>
            </div>

            <div className="search-main-container">
                <div className="search-form-card">
                    <form onSubmit={handleSubmit} className="search-form">
                        <div className="form-left">
                            <div className="input-group">
                                <label className={errors.inn ? 'label-error' : ''}>ИНН компании </label>
                                <input 
                                    type="text" 
                                    placeholder="10 цифр"
                                    className={errors.inn ? 'input-error' : ''}
                                    value={inn}
                                    onChange={(e) => {
                                        setInn(e.target.value);
                                        if (errors.inn) setErrors({...errors, inn: null});
                                    }}
                                />
                                {errors.inn && <span className="error-text">{errors.inn}</span>}
                            </div>

                            <div className="input-group">
                                <label>Тональность</label>
                                <select value={tonality} onChange={(e) => setTonality(e.target.value)}>
                                    <option value="any">Любая</option>
                                    <option value="positive">Позитивная</option>
                                    <option value="negative">Негативная</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <label className={errors.limit ? 'label-error' : ''}>Количество документов в выдаче </label>
                                <input 
                                    type="number" 
                                    placeholder="От 1 до 1000"
                                    className={errors.limit ? 'input-error' : ''}
                                    value={limit}
                                    onChange={(e) => {
                                        setLimit(e.target.value);
                                        if (errors.limit) setErrors({...errors, limit: null});
                                    }}
                                />
                                {errors.limit && <span className="error-text">{errors.limit}</span>}
                            </div>

                            <div className="input-group date-group">
                                <label className={errors.date ? 'label-error' : ''}>Диапазон поиска </label>
                                <div className="date-inputs">
                                    <input 
                                        type="date" 
                                        className={errors.date ? 'input-error' : ''} 
                                        value={startDate}
                                        onChange={(e) => {
                                            setStartDate(e.target.value);
                                            if (errors.date) setErrors({...errors, date: null});
                                        }} 
                                    />
                                    <input 
                                        type="date" 
                                        className={errors.date ? 'input-error' : ''} 
                                        value={endDate}
                                        onChange={(e) => {
                                            setEndDate(e.target.value);
                                            if (errors.date) setErrors({...errors, date: null});
                                        }} 
                                    />
                                </div>
                                {errors.date && <span className="error-text">{errors.date}</span>}
                            </div>
                        </div>

                        <div className="form-right">
                            <div className="checkbox-group">
                                <label><input type="checkbox" defaultChecked /> Признак максимальной полноты</label>
                                <label><input type="checkbox" defaultChecked /> Упоминания в бизнес-контексте</label>
                                <label><input type="checkbox" defaultChecked /> Главная роль в публикации</label>
                                <label className="disabled"><input type="checkbox" disabled /> Публикации только с риск-факторами</label>
                                <label className="disabled"><input type="checkbox" disabled /> Включать технические новости рынков</label>
                                <label><input type="checkbox" defaultChecked /> Включать анонсы и календари</label>
                                <label className="disabled"><input type="checkbox" disabled /> Включать сводки новостей</label>
                            </div>
                            
                            <div className="submit-block">
                                <button 
                                    type="submit" 
                                    className="search-btn" 
                                    disabled={!isFormValid || loading}
                                >
                                    {loading ? 'Загрузка...' : 'Поиск'}
                                </button>
                                <p>* Обязательные к заполнению поля</p>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="search-illustration">
                    <img src={RocketImg} alt="guy with rocket" className="main-rocket-img" />
                </div>
            </div>
        </div>
    );
};

export default SearchPage;