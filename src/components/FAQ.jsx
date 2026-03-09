import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqs = [
    {
        question: "Who can apply for Karo Pitch?",
        answer: "Any early-stage startup founder based in India can apply. We have a special focus on founders from Tier-2 and Tier-3 cities across sectors like D2C, SaaS, MSMEs, and Manufacturing."
    },
    {
        question: "Is there an application fee?",
        answer: "No, Karo Pitch is free for all founders to apply. Our goal is to democratize access to funding and mentorship without any financial barriers for the start."
    },
    {
        question: "What documents do I need to pitch?",
        answer: "Initially, you just need a well-structured pitch deck (PDF/PPT) and basic details about your startup. If shortlisted, we might ask for more specific data points for the live session."
    },
    {
        question: "How does the selection process work?",
        answer: "Our expert panel at KaroStartup reviews every application based on problem scalability, team strength, and product-market fit. Shortlisted founders are then mentored before the final live pitch."
    },
    {
        question: "Will I get funded immediately?",
        answer: "While we facilitate direct connections to investors who are looking to deploy capital, the final funding decision rests with the investors after their due diligence process."
    }
];

const FAQItem = ({ question, answer, isOpen, toggle }) => (
    <div className="border-b border-slate-200 last:border-0 overflow-hidden">
        <button
            onClick={toggle}
            className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        >
            <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-primary' : 'text-dark group-hover:text-primary'}`}>
                {question}
            </span>
            <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                <ChevronDown size={24} className={isOpen ? 'text-primary' : 'text-slate-400'} />
            </div>
        </button>
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="pb-6 text-slate-600 leading-relaxed">
                        {answer}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="faq" className="section-padding bg-white">
            <div className="container-custom">
                <div className="grid lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-1">
                        <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block underline decoration-secondary decoration-2 underline-offset-8">Support</span>
                        <h2 className="text-4xl font-bold text-dark mb-6">Frequently <span className="gradient-text">Asked Questions</span></h2>
                        <p className="text-slate-600 mb-8">
                            Everything you need to know about the platform and our pitch events. Can't find the answer you're looking for?
                        </p>
                        <div className="flex items-center space-x-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <HelpCircle size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-dark">Still have questions?</p>
                                <a href="mailto:support@karopitch.com" className="text-sm text-primary hover:underline">Contact our support team</a>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <div className="bg-slate-50/50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100">
                            {faqs.map((faq, idx) => (
                                <FAQItem
                                    key={idx}
                                    question={faq.question}
                                    answer={faq.answer}
                                    isOpen={openIndex === idx}
                                    toggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
