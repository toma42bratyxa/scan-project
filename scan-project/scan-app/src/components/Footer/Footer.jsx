import React from 'react';
import './Footer.css';
// Используем то же лого, что и в шапке
import logo from '../../assets/logo-footer.png'; 

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo-container">
                    {/* Применяем специальный класс для инверсии цвета */}
                    <img src={logo} alt="СКАН" className="footer-logo-white" />
                </div>

                <div className="footer-info">
                    <p>г. Москва, Цветной б-р, 40</p>
                    <p>+7 495 771 21 11</p>
                    <p>info@skan.ru</p>
                    <br />
                    <p className="copyright">Copyright. 2022</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;