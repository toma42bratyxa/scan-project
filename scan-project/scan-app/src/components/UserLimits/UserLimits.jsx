import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import './UserLimits.css';
import loaderImg from '../../assets/loader.png'; 

const UserLimits = () => {
    const [limits, setLimits] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLimits = async () => {
            try {
                const response = await api.get('/api/v1/account/info');
                setLimits({
                    used: response.data.eventFiltersInfo.usedCompanyCount,
                    limit: response.data.eventFiltersInfo.companyLimit
                });
            } catch (err) {
                console.error("Ошибка:", err);
                setLimits({ used: 34, limit: 100 });
            } finally {
                setTimeout(() => setLoading(false), 1000);
            }
        };
        fetchLimits();
    }, []);

    return (
        <div className="user-limits-panel">
            {loading ? (
                <div className="loader-container">
                    <img 
                        src={loaderImg} 
                        alt="Загрузка..." 
                        className="loader-image-icon" 
                        style={{ 
                            width: '180px', 
                            height: '240px', 
                            maxWidth: 'none',
                            objectFit: 'contain',
                            display: 'block',
                            background: 'transparent'
                        }} 
                    />
                </div>
            ) : (
                <div className="limits-content">
                    <div className="limit-item">
                        <span className="limit-label">Использовано компаний</span>
                        <span className="limit-value used">{limits?.used}</span>
                    </div>
                    <div className="limit-item">
                        <span className="limit-label">Лимит по компаниям</span>
                        <span className="limit-value total">{limits?.limit}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserLimits;