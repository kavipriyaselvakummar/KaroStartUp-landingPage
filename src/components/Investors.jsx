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
    // Triple the list to ensure seamless marquee animation
    const marqueeItems = [...investors, ...investors, ...investors];

    return (
        <section id="investors" className="section-padding bg-slate-900 text-white overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/20 rounded-full blur-[120px] -mr-[10%] -mt-[10%]" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary/10 rounded-full blur-[100px] -ml-[5%] -mb-[5%]" />

            <div className="container-custom relative z-10 text-center mb-20">
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Our Partner Ecosystem</span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">Meet <span className="gradient-text">Investors</span> Looking for the Next Big Startup</h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                    Karo Pitch connects you with a curated network of over 100+ top VCs, family offices, and angel investors from India and around the world.
                </p>
            </div>

            {/* Modern Marquee Implementation */}
            <div className="relative py-10 bg-white/5 backdrop-blur-sm border-y border-white/10">
                <div className="flex overflow-hidden group">
                    <motion.div
                        className="flex whitespace-nowrap"
                        animate={{ x: [0, -1500] }}
                        transition={{
                            duration: 40,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    >
                        {marqueeItems.map((investor, idx) => (
                            <div
                                key={idx}
                                className="flex items-center space-x-4 mx-12 p-4 bg-white/10 rounded-2xl border border-white/10 hover:bg-white/20 transition-all cursor-default min-w-[250px]"
                            >
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-lg text-white shadow-lg shrink-0">
                                    {investor.logo}
                                </div>
                                <div className="text-left">
                                    <h3 className="font-bold text-sm text-white">{investor.name}</h3>
                                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">{investor.type}</span>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Soft edge masking for the marquee */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-20" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-20" />
            </div>

            <div className="container-custom mt-24">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700 items-center justify-items-center">
                    {['Venture Hub', 'Angel Network', 'Impact Fund', 'Tech Titans', 'Growth VC'].map((label, idx) => (
                        <div key={idx} className="text-xl font-bold tracking-widest uppercase hover:text-primary transition-colors cursor-default whitespace-nowrap">
                            {label}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Investors;
