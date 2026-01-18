import { useState, useEffect } from 'react';
import { User, Lock, Bus, Mail, Phone, ArrowRight, LogOut } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import './Login.css';

const Login = () => {
    const location = useLocation();
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [role, setRole] = useState('customer'); // For login mode styles

    useEffect(() => {
        if (location.state && location.state.mode === 'signup') {
            setIsLoginMode(false);
        }
    }, [location]);

    // Registration States
    const [regStep, setRegStep] = useState(1); // 1: Details, 2: OTP
    const [otp, setOtp] = useState('');

    const getTheme = () => {
        if (!isLoginMode) return 'theme-signup'; // Generic theme for signup
        switch (role) {
            case 'admin': return 'theme-admin';
            case 'driver': return 'theme-driver';
            default: return 'theme-customer';
        }
    };

    const handleSendOtp = (e) => {
        e.preventDefault();
        // Verify inputs mock
        setRegStep(2);
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        alert("OTP Verified! Account Created.");
        setIsLoginMode(true);
        setRegStep(1);
    };

    return (
        <div className={`login-split-page ${getTheme()}`}>

            {/* Left Panel: Branding */}
            <div className="login-left">
                <div className="brand-content">
                    <h1>URBAN<span className="h-outline">TREK</span></h1>
                    <p className="login-tagline">
                        {isLoginMode
                            ? "Real-Time Bus Tracking System and Management System"
                            : "Join the Future of Commute Management"}
                    </p>

                    <div className="bus-graphic">
                        <Bus size={100} className="bus-icon" />
                        <div className="road-line"></div>
                    </div>
                </div>
            </div>

            {/* Right Panel: Form */}
            <div className="login-right">
                {/* Diagonal styling */}
                <div className="diagonal-line"></div>

                <div className="login-form-container">
                    <div className="login-header-right">
                        <h2>{isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>
                        <p>{isLoginMode ? 'Login to your dashboard' : 'Register to get started'}</p>
                    </div>

                    {/* Login Mode Content */}
                    {isLoginMode ? (
                        <>
                            <div className="role-pills">
                                <span className={role === 'customer' ? 'active' : ''} onClick={() => setRole('customer')}>Student</span>
                                <span className={role === 'driver' ? 'active' : ''} onClick={() => setRole('driver')}>Driver</span>
                                <span className={role === 'admin' ? 'active' : ''} onClick={() => setRole('admin')}>Admin</span>
                            </div>

                            <form className="modern-form">
                                <div className="input-field">
                                    <label>EMAIL ID</label>
                                    <div className="field-wrapper">
                                        <User size={18} />
                                        <input type="email" placeholder="Enter your email" />
                                    </div>
                                </div>

                                <div className="input-field">
                                    <label>PASSWORD</label>
                                    <div className="field-wrapper">
                                        <Lock size={18} />
                                        <input type="password" placeholder="Enter your password" />
                                    </div>
                                </div>

                                <button type="submit" className="login-submit-btn">LOGIN</button>

                                <div className="divider-or"><span>OR</span></div>

                                <button type="button" className="google-btn">
                                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                                    Sign in with Google
                                </button>

                                <div className="form-toggle-link">
                                    New to Urban Trek? <span onClick={() => setIsLoginMode(false)}>Create an Account</span>
                                </div>
                            </form>
                        </>
                    ) : (
                        /* Signup Mode Content */
                        <div className="signup-flow">
                            {regStep === 1 && (
                                <form className="modern-form" onSubmit={handleSendOtp}>
                                    <div className="input-field">
                                        <label>FULL NAME</label>
                                        <div className="field-wrapper">
                                            <User size={18} />
                                            <input type="text" placeholder="John Doe" required />
                                        </div>
                                    </div>
                                    <div className="input-field">
                                        <label>Phone Number</label>
                                        <div className="field-wrapper">
                                            <Phone size={18} />
                                            <input type="tel" placeholder="+91 99999 99999" required />
                                        </div>
                                    </div>
                                    <div className="input-field">
                                        <label>Email ID</label>
                                        <div className="field-wrapper">
                                            <Mail size={18} />
                                            <input type="email" placeholder="john@example.com" required />
                                        </div>
                                    </div>
                                    <button type="submit" className="login-submit-btn">
                                        Get OTP <ArrowRight size={18} />
                                    </button>
                                </form>
                            )}

                            {regStep === 2 && (
                                <form className="modern-form" onSubmit={handleVerifyOtp}>
                                    <div className="otp-info">
                                        OTP sent to your registered mobile number.
                                    </div>
                                    <div className="input-field">
                                        <label>ENTER OTP</label>
                                        <div className="field-wrapper">
                                            <Lock size={18} />
                                            <input
                                                type="text"
                                                placeholder="_ _ _ _"
                                                className="otp-input"
                                                value={otp}
                                                onChange={(e) => setOtp(e.target.value)}
                                                maxLength={4}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <button type="submit" className="login-submit-btn">
                                        Verify & Register
                                    </button>
                                    <button type="button" className="text-btn" onClick={() => setRegStep(1)}>
                                        Change Details
                                    </button>
                                </form>
                            )}

                            <div className="divider-or"><span>OR</span></div>

                            <button type="button" className="google-btn">
                                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                                Sign up with Google
                            </button>

                            <div className="form-toggle-link">
                                Already have an account? <span onClick={() => setIsLoginMode(true)}>Login here</span>
                            </div>

                            <button className="exit-reg-btn" onClick={() => setIsLoginMode(true)}>
                                <LogOut size={16} /> Exit Registration
                            </button>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Login;
