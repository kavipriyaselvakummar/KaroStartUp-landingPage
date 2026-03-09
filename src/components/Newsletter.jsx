import React from 'react';
import { motion } from 'framer-motion';
import { Send, Bell } from 'lucide-react';

const Newsletter = () => {
    return (
        <section className="section-padding bg-slate-900 overflow-hidden relative">
            {/* Decorative gradient */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-50" />

            <div className="container-custom relative z-10">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center px-4 py-2 bg-primary/20 text-primary-light rounded-full text-sm font-bold mb-6">
                            <Bell size={16} className="mr-2" />
                            <span>Never Miss a Pitch</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Stay Ahead of the <span className="gradient-text">Startup Curve</span></h2>
                        <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
                            Get weekly updates on new startups, upcoming pitch events, and exclusive investor insights delivered directly to your inbox.
                        </p>

                        <form onSubmit={(e) => e.preventDefault()} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-1 px-8 py-5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                required
                            />
                            <button
                                type="submit"
                                className="px-10 py-5 bg-primary text-white font-bold rounded-2xl text-lg hover:bg-primary-dark transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center shadow-xl shadow-primary/20"
                            >
                                Subscribe Now
                                <Send size={20} className="ml-2" />
                            </button>
                        </form>

                        <p className="mt-8 text-sm text-slate-500">
                            Join 5,000+ subscribers. No spam, only value. Unsubscribe anytime.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
