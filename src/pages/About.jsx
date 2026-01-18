import { Shield, Target, Award, Users } from 'lucide-react';
import './About.css';

const About = () => {
    const features = [
        {
            icon: <Shield size={32} />,
            title: "Safety First",
            desc: "Our top priority is the safety of every student. We employ advanced encryption and real-time monitoring to ensure secure commutes."
        },
        {
            icon: <Target size={32} />,
            title: "Precision Tracking",
            desc: "Leveraging GPS technology to provide pinpoint accuracy in location tracking, giving parents and schools total peace of mind."
        },
        {
            icon: <Award size={32} />,
            title: "Excellence",
            desc: "Committed to delivering the highest quality service with 99.9% uptime and dedicated 24/7 support for all our partners."
        },
        {
            icon: <Users size={32} />,
            title: "Community Focused",
            desc: "Building a trusted ecosystem where schools, parents, and drivers collaborate seamlessly for a better transportation experience."
        }
    ];

    return (
        <div className="about-page">
            <div className="container">
                <div className="about-header">
                    <h1>Reimagining <span className="text-gradient">School Commutes</span></h1>
                    <p className="about-subtitle">
                        Urban Trek is on a mission to bring transparency, safety, and efficiency to school transportation through cutting-edge technology.
                    </p>
                </div>

                <div className="mission-section glass">
                    <div className="mission-content">
                        <h2>Our Mission</h2>
                        <p>
                            To bridge the gap between schools, parents, and transportation providers by creating a unified, intelligent platform.
                            We believe that technology should empower peace of mind, ensuring that every child's journey to education is safe, predictable, and stress-free.
                        </p>
                    </div>
                    <div className="mission-visual">
                        <div className="visual-circle"></div>
                        <div className="visual-line"></div>
                    </div>
                </div>

                <div className="why-us-section">
                    <h2>Why Choose Urban Trek?</h2>
                    <div className="features-grid">
                        {features.map((item, index) => (
                            <div key={index} className="feature-box glass-card">
                                <div className="feature-icon">{item.icon}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>


            </div>
        </div>
    );
};

export default About;
