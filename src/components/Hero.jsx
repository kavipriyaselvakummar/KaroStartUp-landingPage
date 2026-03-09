import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Users, TrendingUp } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
            {/* Background Gradient Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]" />
                <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] bg-secondary/10 rounded-full blur-[100px]" />
            </div>

            <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
                        <Rocket size={16} className="mr-2" />
                        <span>Empowering Founders Across India</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-dark leading-tight mb-6">
                        Pitch Your Startup to <span className="gradient-text">India's Top Investors</span>
                    </h1>
                    <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
                        Karo Pitch is a platform where founders from across India can present their startups to investors, gain visibility, mentorship, and funding opportunities.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="#apply" className="btn-primary flex items-center justify-center">
                            Apply to Pitch
                        </a>
                        <a href="#startups" className="btn-outline flex items-center justify-center">
                            Explore Startups
                        </a>
                    </div>

                    <div className="mt-12 flex items-center space-x-8">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="Founder" />
                                </div>
                            ))}
                        </div>
                        <div className="text-sm font-medium text-slate-500">
                            <span className="text-dark font-bold">500+</span> Founders joined this week
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    <div className="glass-card p-4 relative overflow-hidden">
                        <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                            <div className="grid grid-cols-2 gap-6 p-8 w-full h-full">
                                {[
                                    { icon: Rocket, label: 'High Growth', color: 'text-blue-500', bg: 'bg-blue-100' },
                                    { icon: Users, label: 'Top VCs', color: 'text-purple-500', bg: 'bg-purple-100' },
                                    { icon: TrendingUp, label: 'Funding', color: 'text-green-500', bg: 'bg-green-100' },
                                    { icon: Users, label: 'Mentorship', color: 'text-orange-500', bg: 'bg-orange-100' }
                                ].map((item, idx) => (
                                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center justify-center space-y-3 transform transition-transform hover:-translate-y-2">
                                        <div className={`${item.bg} ${item.color} p-3 rounded-xl`}>
                                            <item.icon size={28} />
                                        </div>
                                        <span className="font-bold text-dark text-center">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Floating accent elements */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-2xl animate-pulse" />
                    <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse delay-700" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
