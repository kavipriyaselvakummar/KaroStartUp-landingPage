import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Laptop, Factory, Globe, Database, Smartphone } from 'lucide-react';

const categories = [
    { icon: ShoppingBag, name: 'D2C Brands', desc: 'Direct-to-consumer lifestyle and product brands.' },
    { icon: Smartphone, name: 'Consumer Startups', desc: 'B2C mobile apps and consumer tech services.' },
    { icon: Database, name: 'SaaS Startups', desc: 'Enterprise software and cloud-based solutions.' },
    { icon: Factory, name: 'Manufacturing', desc: 'Heavy industries and advanced manufacturing units.' },
    { icon: Globe, name: 'Bharat-focused', desc: 'Solutions catering to Tier 2/3 city populations.' },
    { icon: Laptop, name: 'MSMEs', desc: 'Micro, small and medium enterprises with growth potential.' }
];

const WhoCanApply = () => {
    return (
        <section id="who-can-apply" className="section-padding bg-white">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-xl">
                        <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Eligibility</span>
                        <h2 className="text-4xl font-bold text-dark mb-4">Who Can <span className="gradient-text">Apply?</span></h2>
                        <p className="text-slate-600">
                            We welcome startups from all sectors! If you're building something that moves India forward, we want to hear from you.
                        </p>
                    </div>
                    <a href="#apply" className="btn-outline">
                        Check Guidelines
                    </a>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            whileHover={{ scale: 1.02 }}
                            className="p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-primary/30 transition-all group"
                        >
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-xl bg-white shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                    <cat.icon size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-dark mb-2">{cat.name}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{cat.desc}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhoCanApply;
