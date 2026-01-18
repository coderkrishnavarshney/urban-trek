import { Link } from 'react-router-dom';
import { ChevronRight, Shield, Zap, Clock } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-glow"></div>
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="badge glass">
                        <span className="badge-dot"></span>
                        Now Live in Kanpur only
                    </div>
                    <h1>
                        Track Your Ride <br />
                        <span className="text-gradient">In Real-Time</span>
                    </h1>
                    <p className="hero-subtitle">
                        Experience the future of commuting with Urban Trek. Advanced GPS tracking,
                        smart notifications, and precise ETA predictions for a seamless journey.
                    </p>
                    <div className="hero-btns">
                        <Link to="/login" className="btn btn-primary">
                            Get Started <ChevronRight size={20} />
                        </Link>
                        <Link to="/services" className="btn btn-outline">
                            Explore Services
                        </Link>
                    </div>

                    <div className="hero-stats glass">
                        <div className="stat-item">
                            <div className="stat-icon"><Shield size={24} color="#00d2d3" /></div>
                            <div>
                                <h4>Secure</h4>
                                <p>Encrypted Data</p>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon"><Zap size={24} color="#00d2d3" /></div>
                            <div>
                                <h4>Fast</h4>
                                <p>Real-time Updates</p>
                            </div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-icon"><Clock size={24} color="#00d2d3" /></div>
                            <div>
                                <h4>Precise</h4>
                                <p>Accurate ETA</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hero-image">
                    {/* Placeholder for a 3D bus or map illustration */}
                    <div className="image-placeholder glass">
                        <div className="scanner-line"></div>
                        <div className="map-grid"></div>
                        <div className="location-pin"></div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Hero;
