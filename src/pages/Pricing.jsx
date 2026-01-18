import { useState } from 'react';
import { Check, ShieldCheck, RefreshCw, Server } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
    const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'yearly'

    const plans = {
        basic: { monthly: 1000, yearly: 950 },
        pro: { monthly: 2000, yearly: 1900 }
    };

    return (
        <div className="page-container">
            <div className="container">
                <div className="pricing-header">
                    <h1>Choose Your <span className="text-gradient">Perfect Plan</span></h1>
                    <p>Scale your bus tracking system with flexible pricing designed for organizations of all sizes.</p>

                    <div className="billing-toggle-wrapper">
                        <span className={billingCycle === 'monthly' ? 'active-label' : ''}>Monthly</span>
                        <div
                            className={`toggle-switch ${billingCycle}`}
                            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                        >
                            <div className="switch-handle"></div>
                        </div>
                        <span className={billingCycle === 'yearly' ? 'active-label' : ''}>
                            Yearly <span className="save-badge">Save 5%</span>
                        </span>
                    </div>
                </div>

                <div className="pricing-grid">
                    {/* Basic Plan */}
                    <div className="pricing-card glass">
                        <div className="plan-name">Basic</div>
                        <div className="plan-price">
                            <span className="currency">₹</span>
                            {billingCycle === 'monthly' ? plans.basic.monthly : plans.basic.yearly}
                            <span className="period">/mo</span>
                        </div>

                        <ul className="plan-features-list">
                            <li><Check size={16} /> Real-time bus tracking</li>
                            <li><Check size={16} /> Basic route management</li>
                            <li><Check size={16} /> Email notifications</li>
                            <li><Check size={16} /> Mobile app access</li>
                            <li><Check size={16} /> Standard support</li>
                            <li><Check size={16} /> Basic analytics</li>
                        </ul>

                        <button className="btn btn-outline full-width">Buy Now</button>
                    </div>

                    {/* Pro Plan */}
                    <div className="pricing-card glass popular">
                        <div className="popular-badge">Most Popular</div>
                        <div className="plan-name">Advanced</div>
                        <div className="plan-price">
                            <span className="currency">₹</span>
                            {billingCycle === 'monthly' ? plans.pro.monthly : plans.pro.yearly}
                            <span className="period">/mo</span>
                        </div>

                        <ul className="plan-features-list">
                            <li><Check size={16} /> Everything in Basic</li>
                            <li><Check size={16} /> Advanced route optimization</li>
                            <li><Check size={16} /> SMS & Push notifications</li>
                            <li><Check size={16} /> Priority support</li>
                            <li><Check size={16} /> Advanced analytics & reports</li>
                            <li><Check size={16} /> Custom branding</li>
                            <li><Check size={16} /> API access</li>
                            <li><Check size={16} /> Multi-admin support</li>
                        </ul>

                        <button className="btn btn-primary full-width">Buy Now</button>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="pricing-card glass">
                        <div className="plan-name">Enterprise</div>
                        <div className="plan-price custom-price">
                            Custom
                        </div>
                        <div className="contact-sales">Contact Sales</div>

                        <ul className="plan-features-list">
                            <li><Check size={16} /> Dedicated account manager</li>
                            <li><Check size={16} /> 24/7 premium support</li>
                            <li><Check size={16} /> Custom integrations</li>
                            <li><Check size={16} /> On-premise deployment</li>
                            <li><Check size={16} /> Advanced security features</li>
                            <li><Check size={16} /> SLA guarantee</li>
                        </ul>
                        <button className="btn btn-outline full-width">Contact Sales</button>
                    </div>
                </div>

                {/* All Plans Include Section */}
                <div className="all-plans-section">
                    <h2>All plans include</h2>
                    <div className="included-features-grid">
                        <div className="included-card">
                            <ShieldCheck className="included-icon" />
                            <span>Secure data encryption</span>
                        </div>
                        <div className="included-card">
                            <RefreshCw className="included-icon" />
                            <span>Regular updates</span>
                        </div>
                        <div className="included-card">
                            <Server className="included-icon" />
                            <span>99.9% uptime SLA</span>
                        </div>
                        <div className="included-card">
                            <Check className="included-icon" />
                            <span>Free onboarding</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Pricing;
