import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Counter = ({ value, label, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    // Clean numeric value to count to
    const target = parseInt(value.replace(/\D/g, ''));

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const duration = 2000;
            const increment = target / (duration / 16);

            const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                    setCount(target);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);

            return () => clearInterval(timer);
        }
    }, [isInView, target]);

    return (
        <div ref={ref} className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 flex items-baseline justify-center">
                {count}{suffix && <span className="text-2xl ml-1">{suffix}</span>}
            </div>
            <div className="text-xs font-medium text-blue-100 uppercase tracking-widest opacity-80">{label}</div>
        </div>
    );
};

const CTA = () => {
    return (
        <section id="apply" className="section-padding bg-white overflow-hidden relative">
            {/* Background decoration lines */}
            <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none">
                <div className="absolute h-px w-full bg-dark top-1/4" />
                <div className="absolute h-px w-full bg-dark top-2/4" />
                <div className="absolute h-px w-full bg-dark top-3/4" />
                <div className="absolute w-px h-full bg-dark left-1/4" />
                <div className="absolute w-px h-full bg-dark left-2/4" />
                <div className="absolute w-px h-full bg-dark left-3/4" />
            </div>

            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-primary rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-primary/20"
                >
                    {/* Subtle background circles */}
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl opacity-60" />

                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">Ready to Pitch Your <span className="text-secondary-light">Startup?</span></h2>
                    <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
                        Take the first step towards your funding journey. Join India's most founder-friendly platform and get the spotlight you deserve.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
                        <button className="px-10 py-5 bg-white text-primary font-extrabold rounded-2xl text-lg hover:bg-slate-50 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-dark/30 hover:shadow-2xl">
                            Apply to Pitch Now
                        </button>
                        <button className="px-10 py-5 bg-primary-dark text-white font-bold rounded-2xl text-lg hover:bg-slate-900 transition-all transform hover:scale-105 active:scale-95 border border-white/10 shadow-xl shadow-dark/30">
                            Partner With Us
                        </button>
                    </div>

                    <div className="pt-16 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
                        <Counter value="1000" suffix="+" label="Startups Supported" />
                        <Counter value="200" suffix="+" label="Active Investors" />
                        <Counter value="10" suffix="Cr+" label="Funding Facilitated" />
                        <Counter value="50" suffix="+" label="Media Partners" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
