import React from 'react';
import { motion } from 'framer-motion';

const investors = [
    { name: 'Sequoia India', type: 'Venture Capital', logo: 'VC' },
    { name: 'Accel Partners', type: 'Venture Capital', logo: 'AP' },
    { name: 'Kalaari Capital', type: 'Early Stage Fund', logo: 'KC' },
    { name: 'Nexus Venture', type: 'Venture Capital', logo: 'NV' },
    { name: 'Matrix Partners', type: 'Venture Capital', logo: 'MP' },
    { name: 'Ritesh Malik', type: 'Angel Investor', logo: 'RM' },
];

const Investors = () => {
    return (
        <section id="investors" className="section-padding bg-slate-900 text-white overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/20 rounded-full blur-[120px] -mr-[10%] -mt-[10%]" />

            <div className="container-custom relative z-10">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Our Partners</span>
                    <h2 className="text-4xl font-bold mb-4">Meet Investors Looking for the <span className="gradient-text">Next Big Startup</span></h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Karo Pitch connects you with a curated network of over 100+ top VCs, family offices, and angel investors from India and around the world.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {investors.map((investor, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-all cursor-default"
                        >
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-xl mb-4 text-white shadow-lg">
                                {investor.logo}
                            </div>
                            <h3 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">{investor.name}</h3>
                            <span className="text-xs text-slate-500">{investor.type}</span>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all px-8">
                    {/* Placeholder for more marquee-style logos if needed */}
                    <div className="text-xl font-bold tracking-widest uppercase">Venture Hub</div>
                    <div className="text-xl font-bold tracking-widest uppercase">Angel Network</div>
                    <div className="text-xl font-bold tracking-widest uppercase">Impact Fund</div>
                    <div className="text-xl font-bold tracking-widest uppercase">Tech Titans</div>
                    <div className="text-xl font-bold tracking-widest uppercase">Growth VC</div>
                </div>
            </div>
        </section>
    );
};

export default Investors;
