import React from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-primary-bg/80 via-primary-bg/50 to-primary-bg z-10" />
                {/* Placeholder for musical/spiritual background */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay" />
            </div>

            <div className="container mx-auto px-6 relative z-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-accent font-medium tracking-widest mb-4 uppercase text-sm md:text-base">
                        Worship • Peace • Meditation
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold text-text-heading mb-6 leading-tight">
                        GT Visual Ministries
                    </h1>
                    <p className="text-lg md:text-2xl text-text-body font-light mb-8 max-w-3xl mx-auto italic">
                        “Make a joyful noise to the Lord, all the earth; break forth into joyous song and sing praises!”
                        <span className="block mt-2 text-accent text-base not-italic font-medium">— Psalm 98:4</span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a
                            href="#moods"
                            className="px-8 py-4 bg-accent hover:bg-accent-hover text-primary-bg font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(46,204,143,0.4)] flex items-center gap-2"
                        >
                            <Play className="w-5 h-5 fill-current" />
                            Explore Songs
                        </a>
                        <a
                            href="https://www.youtube.com/@thivyapalanjonathan1887"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 border-2 border-accent text-accent hover:bg-accent/10 font-bold rounded-full transition-all duration-300 hover:scale-105 flex items-center gap-2"
                        >
                            Visit YouTube Channel
                            <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-t from-primary-bg to-transparent pointer-events-none" />
        </section>
    );
};

export default Hero;
