import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Smartphone, Apple } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <div className="navbar-wrapper">
            {/* Top Download Bar */}
            <div className="top-bar">
                <div className="container top-bar-content">
                    <span>Download our App:</span>
                    <div className="app-links">
                        <a href="#" className="app-link">
                            <Apple size={14} /> iOS
                        </a>
                        <a href="#" className="app-link">
                            <Smartphone size={14} /> Android
                        </a>
                    </div>
                </div>
            </div>

            <nav className="navbar">
                <div className="container navbar-container">
                    <Link to="/" className="logo">
                        <MapPin color="#00d2d3" size={28} />
                        <span className="logo-text">Urban<span className="highlight">Trek</span></span>
                    </Link>

                    <div className="menu-icon" onClick={toggleMenu}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </div>

                    <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
                        <li><Link to="/" className={isActive('/')} onClick={toggleMenu}>Home</Link></li>
                        <li><Link to="/about" className={isActive('/about')} onClick={toggleMenu}>About</Link></li>
                        <li><Link to="/services" className={isActive('/services')} onClick={toggleMenu}>Services</Link></li>
                        <li><Link to="/pricing" className={isActive('/pricing')} onClick={toggleMenu}>Pricing</Link></li>
                        <li><Link to="/contact" className={isActive('/contact')} onClick={toggleMenu}>Contact</Link></li>
                        <li><Link to="/login" className="btn btn-primary nav-btn" onClick={toggleMenu}>Login</Link></li>
                    </ul>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
