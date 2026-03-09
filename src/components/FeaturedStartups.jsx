import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Tag } from 'lucide-react';

const startups = [
    {
        name: 'GreenBasket',
        category: 'D2C Food Brand',
        description: 'Farm-to-home organic groceries platform serving over 10,000 households across India.',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
        color: 'border-green-200'
    },
    {
        name: 'QuickLedger',
        category: 'SaaS',
        description: 'AI-powered accounting software designed for small businesses and independent freelancers.',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
        color: 'border-blue-200'
    },
    {
        name: 'BharatBuild',
        category: 'Manufacturing',
        description: 'Developing affordable and sustainable construction materials for modern infrastructure projects.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
        color: 'border-orange-200'
    }
];

const FeaturedStartups = () => {
    return (
        <section id="startups" className="section-padding bg-slate-50">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-xl">
                        <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Success Stories</span>
                        <h2 className="text-4xl font-bold text-dark mb-4">Featured <span className="gradient-text">Startups</span></h2>
                        <p className="text-slate-600">
                            Discover the most promising startups from our ecosystem. These founders are redefining industries across India.
                        </p>
                    </div>
                    <a href="#apply" className="font-bold text-primary hover:text-primary-dark transition-colors inline-flex items-center group">
                        Apply to be featured
                        <ExternalLink size={18} className="ml-2 transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {startups.map((startup, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={`bg-white rounded-3xl overflow-hidden border-2 ${startup.color} shadow-sm hover:shadow-xl transition-all group`}
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={startup.image}
                                    alt={startup.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4">
                                    <div className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-dark flex items-center shadow-sm">
                                        <Tag size={12} className="mr-1 text-primary" />
                                        {startup.category}
                                    </div>
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-dark mb-3">{startup.name}</h3>
                                <p className="text-slate-600 mb-6 leading-relaxed">
                                    {startup.description}
                                </p>
                                <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pre-seed / Seed</span>
                                    <button className="text-primary font-bold text-sm hover:underline">Learn more</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedStartups;
