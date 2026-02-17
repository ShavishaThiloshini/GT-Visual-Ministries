import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-secondary-bg text-text-body">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    {/* Image Side */}
                    <motion.div
                        className="w-full md:w-1/2"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border-color/30 group">
                            <div className="aspect-[4/3] bg-card-bg">
                                <img
                                    src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=2070&auto=format&fit=crop"
                                    alt="Worship Music"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-bg/80 to-transparent pointer-events-none" />
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        className="w-full md:w-1/2"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-heading mb-6 relative inline-block">
                            About The Ministry
                            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-accent rounded-full"></span>
                        </h2>
                        <p className="text-lg mb-6 leading-relaxed text-text-body/90">
                            Our mission is to create meaningful, heartfelt music that draws people closer to Christ. Each song is written with a purpose to inspire repentance, encourage spiritual renewal, and prepare for the return of our Lord and Savior, Jesus Christ.
                        </p>
                        <p className="text-lg mb-8 leading-relaxed text-text-body/90">
                            Through our channel, we seek to inspire believers and reach the unreached with the message of hope, salvation, and the love of God. We invite you to join us in this journey of faith, music, and worship, as we strive to share the Gospel through song and empower others to spread the good news.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 bg-card-bg rounded-lg border border-border-color text-center hover:border-accent/50 transition-colors">
                                <h3 className="text-3xl font-bold text-accent mb-1">88</h3>
                                <p className="text-sm text-text-muted">Videos</p>
                            </div>
                            <div className="p-4 bg-card-bg rounded-lg border border-border-color text-center hover:border-accent/50 transition-colors">
                                <h3 className="text-3xl font-bold text-accent mb-1">70k+</h3>
                                <p className="text-sm text-text-muted">Views</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
