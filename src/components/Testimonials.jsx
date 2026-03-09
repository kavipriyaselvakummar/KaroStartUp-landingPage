import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Arjun Mehta',
        role: 'Founder, EcoCharge',
        quote: "Karo Pitch gave us the platform to reach investors we never thought we'd meet. The mentorship was a game-changer for our seed round.",
        image: 'https://i.pravatar.cc/150?u=arjun',
        stars: 5
    },
    {
        name: 'Sanya Gupta',
        role: 'CEO, FashionForward',
        quote: 'Being from a Tier-3 town, awareness was our biggest barrier. Karo Pitch bridged that gap and helped us find our lead investor.',
        image: 'https://i.pravatar.cc/150?u=sanya',
        stars: 5
    },
    {
        name: 'Rahul Verma',
        role: 'CTO, DataGuard',
        quote: "The live pitch event was intense but incredibly reward. We secured mentorship that's still helping us scale after 6 months.",
        image: 'https://i.pravatar.cc/150?u=rahul',
        stars: 5
    }
];

const Testimonials = () => {
    return (
        <section className="section-padding bg-slate-50 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary/5 rounded-full blur-3xl" />

            <div className="container-custom relative z-10 text-center mb-16">
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Voices of Success</span>
                <h2 className="text-4xl font-bold text-dark mb-4">What Our <span className="gradient-text">Founders Say</span></h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    From Tier-2 cities to unicorn dreams, witness the journeys of startups that found their spark at Karo Pitch.
                </p>
            </div>

            <div className="container-custom">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="glass-card p-8 group hover:bg-white transition-all duration-500 border-white/50"
                        >
                            <div className="flex items-center space-x-2 mb-6">
                                {[...Array(item.stars)].map((_, i) => (
                                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <div className="relative mb-8">
                                <Quote size={40} className="absolute -top-4 -left-2 text-primary/10 group-hover:text-primary/20 transition-colors" />
                                <p className="text-slate-600 italic leading-relaxed relative z-10">
                                    "{item.quote}"
                                </p>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-dark">{item.name}</h4>
                                    <p className="text-xs text-slate-500 font-medium">{item.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
