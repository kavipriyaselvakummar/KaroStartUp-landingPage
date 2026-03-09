import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, Video, TrendingUp } from 'lucide-react';

const steps = [
    {
        icon: FileText,
        title: 'Step 1 – Apply with your pitch deck',
        description: 'Submit your pitch deck and basic startup details through our application portal.',
        color: 'bg-blue-100 text-blue-600'
    },
    {
        icon: CheckCircle,
        title: 'Step 2 – Get shortlisted by KaroStartup',
        description: 'Our team of experts will review your application and shortlist the most promising startups.',
        color: 'bg-green-100 text-green-600'
    },
    {
        icon: Video,
        title: 'Step 3 – Pitch live to investors',
        description: 'Present your startup live to a panel of top venture capitalists and angel investors.',
        color: 'bg-purple-100 text-purple-600'
    },
    {
        icon: TrendingUp,
        title: 'Step 4 – Raise funding and scale',
        description: 'Secure investment, gain mentorship, and take your startup to the next level.',
        color: 'bg-orange-100 text-orange-600'
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="section-padding bg-slate-50">
            <div className="container-custom text-center mb-16">
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">The Process</span>
                <h2 className="text-4xl font-bold text-dark mb-4">How it <span className="gradient-text">Works</span></h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    From application to funding, we've designed a simple 4-step process to help you get the visibility you deserve.
                </p>
            </div>

            <div className="container-custom">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="glass-card p-8 flex flex-col items-center text-center group hover:bg-white transition-all transform hover:-translate-y-2 border-transparent hover:border-primary/20"
                        >
                            <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                <step.icon size={30} />
                            </div>
                            <h3 className="text-xl font-bold text-dark mb-4 leading-tight">{step.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>

                            {/* Optional step number marker */}
                            <div className="mt-8 px-4 py-1 bg-slate-100 text-slate-400 font-bold text-xs rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                Step {idx + 1}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
