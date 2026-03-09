import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {
    return (
        <section id="apply" className="section-padding bg-white overflow-hidden relative">
            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
                >
                    {/* Subtle background circles */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to Pitch Your <span className="text-secondary-light">Startup?</span></h2>
                    <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
                        Take the first step towards your funding journey. Apply today and let us help you connect with the right investors and mentors.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <button className="px-10 py-5 bg-white text-primary font-bold rounded-2xl text-lg hover:bg-slate-50 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-dark/20">
                            Apply to Pitch Now
                        </button>
                        <button className="px-10 py-5 bg-primary-dark text-white font-bold rounded-2xl text-lg hover:bg-slate-900 transition-all transform hover:scale-105 active:scale-95 border border-white/10 shadow-xl shadow-dark/20">
                            Partner With Us
                        </button>
                    </div>

                    <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { val: '1000+', label: 'Startups Supported' },
                            { val: '200+', label: 'Active Investors' },
                            { val: '₹10Cr+', label: 'Funding Raised' },
                            { val: '50+', label: 'Media Partners' }
                        ].map((stat, idx) => (
                            <div key={idx}>
                                <div className="text-3xl font-bold text-white mb-2">{stat.val}</div>
                                <div className="text-xs font-medium text-blue-100 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
