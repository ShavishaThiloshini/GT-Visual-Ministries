import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CTA = () => {
    return (
        <section className="py-24 bg-primary-bg relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-text-heading mb-6">
                        Join the Movement
                    </h2>
                    <p className="text-lg text-text-body mb-8 max-w-2xl mx-auto">
                        Are you a musician, visual artist, or storyteller? We are always looking to collaborate
                        with creatives who share our vision of spreading peace through art.
                    </p>
                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=revjonathivya@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-accent hover:bg-accent-hover text-primary-bg font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-3 mx-auto inline-flex"
                    >
                        <Mail className="w-5 h-5" />
                        Start a Project
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
