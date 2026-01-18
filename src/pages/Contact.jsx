import { MapPin, Phone, Mail, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="container contact-container">
                {/* Left Side: Info */}
                <div className="contact-info">
                    <h1>Get in <span className="text-gradient">Touch</span></h1>
                    <p className="contact-subtitle">
                        Have questions or need assistance? We're here to help! Fill out the form or reach out to us directly.
                    </p>

                    <div className="info-items">
                        <div className="info-item">
                            <div className="icon-box"><MapPin size={24} /></div>
                            <div className="info-content">
                                <h3>Our Location</h3>
                                <p>Kanpur, Uttar Pradesh, India</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="icon-box"><Phone size={24} /></div>
                            <div className="info-content">
                                <h3>Phone Number</h3>
                                <p>+91 9115201103</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="icon-box"><Mail size={24} /></div>
                            <div className="info-content">
                                <h3>Email Address</h3>
                                <p>work.krishnavarshney@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="contact-form-wrapper glass">
                    <form>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="John Doe" />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="john@example.com" />
                        </div>

                        <div className="form-group">
                            <label>Subject</label>
                            <input type="text" placeholder="How can we help?" />
                        </div>

                        <div className="form-group">
                            <label>Message</label>
                            <textarea placeholder="Type your message here..." rows="5"></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary submit-btn">
                            Send Message <Send size={18} style={{ marginLeft: '8px' }} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
