import React from 'react';
import { motion } from 'framer-motion';

const AboutKaroStartup = () => {
    return (
        <section className="section-padding bg-white relative overflow-hidden">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">The Organization</span>
                        <h2 className="text-4xl font-bold text-dark mb-6 leading-tight">
                            Powered by <span className="gradient-text">KaroStartup</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            KaroStartup is India's leading startup media and storytelling platform. For over 5 years, we have been publishing the journeys of thousands of founders, capturing the essence of the Indian startup ecosystem.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <div className="text-3xl font-bold text-primary mb-1">5+ Years</div>
                                <div className="text-sm font-medium text-slate-500">Startup Storytelling Experience</div>
                            </div>
                            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <div className="text-3xl font-bold text-primary mb-1">Thousand+</div>
                                <div className="text-sm font-medium text-slate-500">Startup Founder Stories Published</div>
                            </div>
                            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 sm:col-span-2">
                                <div className="text-3xl font-bold text-primary mb-1">Large Community</div>
                                <div className="text-sm font-medium text-slate-500">Active Network of Indian Entrepreneurs</div>
                            </div>
                        </div>

                        <p className="text-slate-500 italic">
                            "Every startup has a story worth telling. We're here to make sure yours is heard by the right people."
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="hidden lg:block relative"
                    >
                        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-4 rounded-[2.5rem] border border-slate-100">
                            <div className="aspect-[3/4] overflow-hidden rounded-[2rem] bg-slate-200">
                                <img
                                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
                                    alt="Team collaboration"
                                    className="w-full h-full object-cover grayscale contrast-125"
                                />
                            </div>
                            {/* Floating card */}
                            <div className="absolute -bottom-10 -left-10 glass-card p-8 max-w-xs animate-bounce-slow">
                                <div className="text-primary font-bold text-lg mb-2">Join the Community</div>
                                <p className="text-xs text-slate-500 mb-4">Connect with like-minded founders and learn from their journeys.</p>
                                <button className="text-dark font-bold text-xs flex items-center hover:text-primary transition-colors">
                                    View Stories
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutKaroStartup;
