import FeatureCard from '../components/FeatureCard';
import { Map, Bell, Clock, Shield, Mail, Smartphone } from 'lucide-react';
import './Services.css';

const Services = () => {
    const services = [
        {
            icon: <Clock />,
            title: "Estimated Time of Arrival",
            desc: "Get accurate ETA updates, allowing parents to plan their schedules effectively and ensure students are ready for pickup/drop-off."
        },
        {
            icon: <Bell />,
            title: "Customizable Notifications",
            desc: "Tailor notifications based on preferences, such as arrival at designated stops or unexpected delays, empowering parents with personalized updates."
        },
        {
            icon: <Map />,
            title: "Real-Time Location Tracking",
            desc: "Track the live location of the school bus in real-time, ensuring parents and school administrators are always informed."
        },
        {
            icon: <Shield />,
            title: "Geofencing Alerts",
            desc: "Receive instant alerts when the bus enters or exits predefined virtual boundaries, providing added safety and security for students."
        },
        {
            icon: <Smartphone />,
            title: "Smart Attendance",
            desc: "Digital attendance logging when students board or alight, notifying parents instantly and maintaining digital records for schools."
        },
        {
            icon: <Clock />,
            title: "Speed Monitoring",
            desc: "Real-time monitoring of bus speed with automated alerts for over-speeding, ensuring driver accountability and student safety."
        }
    ];

    return (
        <div className="services-page">
            <div className="container">
                <div className="services-header">
                    <h1>Powered by <span className="text-gradient">Technology</span></h1>
                    <p>
                        Our platform leverages cutting-edge technology to enhance your experience. From real-time tracking to customizable notifications, we ensure that you stay informed and connected with the latest advancements in transportation management.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="tech-card animate-slide-right" style={{ animationDelay: `${index * 0.2}s` }}>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <div className="tech-icon-wrapper">
                                {service.icon}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Newsletter Section */}
                <div className="newsletter-section glass animate-slide-up">
                    <div className="newsletter-content">
                        <div className="newsletter-icon">
                            <Mail size={40} color="#00d2d3" />
                        </div>
                        <div className="newsletter-text">
                            <h2>Stay Updated</h2>
                            <p>Subscribe to our newsletter to get the latest updates, safety tips, and feature announcements directly to your inbox.</p>
                        </div>
                    </div>
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email address" required />
                        <button type="submit" className="btn btn-primary">Subscribe</button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Services;
