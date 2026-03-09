import React from 'react';
import { Mail, Phone, Instagram, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="pt-20 pb-10 bg-slate-950 text-slate-400">
            <div className="container-custom">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    <div className="lg:col-span-2">
                        <div className="text-2xl font-bold text-white mb-6">Karo Pitch</div>
                        <p className="max-w-md mb-8 leading-relaxed">
                            Bridging the gap between ambitious founders and forward-thinking investors. An initiative by KaroStartup to empower the Indian entrepreneurial ecosystem.
                        </p>
                        <div className="flex space-x-5">
                            {[Instagram, Linkedin, Twitter, Github].map((Icon, idx) => (
                                <a key={idx} href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'How It Works', 'Browse Startups', 'Investor Portal'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:text-primary transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-primary" />
                                <span>hello@karopitch.com</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-primary" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="mt-6 font-bold text-white">Headquarters</li>
                            <li>Bengaluru, Karnataka, India</li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>© {currentYear} Karo Pitch. All rights reserved.</p>
                    <div className="flex space-x-8 mt-6 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
