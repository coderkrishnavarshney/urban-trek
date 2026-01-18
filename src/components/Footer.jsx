import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-col">
                    <div className="logo footer-logo">
                        <MapPin color="#00d2d3" size={24} />
                        <span className="logo-text">Urban<span className="highlight">Trek</span></span>
                    </div>
                    <p className="footer-desc">
                        Revolutionizing daily commutes with real-time tracking, advanced geofencing, and reliable ETA updates. Your safety is our priority.
                    </p>
                </div>

                <div className="footer-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/services">Services</a></li>
                        <li><a href="/pricing">Pricing</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3>Contact Info</h3>
                    <ul>
                        <li className="contact-item"><MapPin size={18} /> Kanpur, Uttar Pradesh, India</li>
                        <li className="contact-item"><Phone size={18} /> +91 9115201103</li>
                        <li className="contact-item"><Mail size={18} /> work.krishnavarshney@gmail.com</li>
                    </ul>
                    <div className="social-links">
                        <a href="#"><Facebook size={20} /></a>
                        <a href="#"><Twitter size={20} /></a>
                        <a href="#"><Instagram size={20} /></a>
                        <a href="#"><Linkedin size={20} /></a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Urban Trek. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
