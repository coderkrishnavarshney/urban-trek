import { useNavigate } from 'react-router-dom';
import { User, Shield, Bus, ArrowRight } from 'lucide-react';
import './DedicatedSpaces.css';

const DedicatedSpaces = () => {
    const navigate = useNavigate();

    const handleLogin = (role) => {
        // Navigate to login with query param or just generic login for now
        navigate('/login');
    };

    return (
        <section className="dedicated-spaces">
            <div className="container">
                <div className="section-header">
                    <h2>Access Your <span className="text-gradient">Dedicated Spaces</span></h2>
                    <p>Our dedicated spaces offer tailored access for various user roles. Each role has a unique portal designed to provide specific functionalities.</p>
                </div>

                <div className="spaces-grid">
                    {/* Admin Card */}
                    <div className="space-card admin-card">
                        <div className="card-icon"><Shield size={40} /></div>
                        <h3>Admin Login</h3>
                        <p>Secure access for system administrators to manage and oversee critical functionalities.</p>
                        <div className="card-actions">
                            <button className="space-btn" onClick={() => handleLogin('admin')}>
                                Login <ArrowRight size={18} />
                            </button>
                            <button className="space-btn outline" onClick={() => navigate('/login', { state: { mode: 'signup' } })}>
                                Sign Up
                            </button>
                        </div>
                    </div>

                    {/* Driver Card */}
                    <div className="space-card driver-card">
                        <div className="card-icon"><Bus size={40} /></div>
                        <h3>Driver Login</h3>
                        <p>Log in portal tailored for drivers, facilitating efficient navigation and task management.</p>
                        <div className="card-actions">
                            <button className="space-btn" onClick={() => handleLogin('driver')}>
                                Login <ArrowRight size={18} />
                            </button>
                            <button className="space-btn outline" onClick={() => navigate('/login', { state: { mode: 'signup' } })}>
                                Sign Up
                            </button>
                        </div>
                    </div>

                    {/* Student/Parent Card */}
                    <div className="space-card student-card">
                        <div className="card-icon"><User size={40} /></div>
                        <h3>Student Login</h3>
                        <p>Customized login interface designed to provide students with seamless access to Bus services.</p>
                        <div className="card-actions">
                            <button className="space-btn" onClick={() => handleLogin('customer')}>
                                Login <ArrowRight size={18} />
                            </button>
                            <button className="space-btn outline" onClick={() => navigate('/login', { state: { mode: 'signup' } })}>
                                Sign Up
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DedicatedSpaces;
