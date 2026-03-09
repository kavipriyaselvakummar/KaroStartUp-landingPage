import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="section-padding bg-white">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-2 lg:order-1"
                    >
                        <div className="relative">
                            <div className="aspect-square bg-gradient-to-tr from-primary to-secondary/40 rounded-3xl transform rotate-3" />
                            <div className="absolute inset-0 aspect-square bg-slate-100 rounded-3xl p-8 flex flex-col justify-center transform -rotate-3 border border-slate-200">
                                <h3 className="text-3xl font-bold text-dark mb-4">Empowering Tier-2 & Tier-3 Cities</h3>
                                <p className="text-slate-600 mb-6">
                                    We believe that great ideas aren't limited to major hubs. Karo Pitch focuses on bringing opportunities to founders in every corner of India.
                                </p>
                                <div className="space-y-4">
                                    {[
                                        'Direct access to top VC firms',
                                        'Personalized pitch mentoring',
                                        'Visibility to thousands of investors',
                                        'A platform built for Indian founders'
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center space-x-3">
                                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span className="font-medium text-slate-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-1 lg:order-2"
                    >
                        <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Our Mission</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-dark mb-8 leading-tight">
                            Bridging the Gap Between <span className="gradient-text">Founders and Funding</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Across India, thousands of founders are building amazing businesses but struggle to access investors and mentorship. Karo Pitch bridges this gap by connecting promising startups with investors through curated pitch events and a startup discovery platform.
                        </p>
                        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                            Started as an initiative by KaroStartup, we understand the journey of a founder. Our platform is designed to be the launching pad for the next generation of Indian unicorns.
                        </p>
                        <div className="flex items-center space-x-4">
                            <a href="#apply" className="font-bold text-primary hover:text-primary-dark transition-colors inline-flex items-center group">
                                Apply to join our ecosystem
                                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
