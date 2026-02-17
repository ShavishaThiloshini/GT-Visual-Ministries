import React, { useState, useEffect } from 'react';
import { Play, Mic2, Gift, Cross, Music2, ExternalLink, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const moods = [
    { id: 'worship', title: 'Worship', icon: <Play className="w-8 h-8" />, color: 'from-blue-600 to-cyan-500' },
    { id: 'christmas', title: 'Christmas', icon: <Gift className="w-8 h-8" />, color: 'from-red-600 to-orange-500' },
    { id: 'good_friday', title: 'Good Friday', icon: <Cross className="w-8 h-8" />, color: 'from-purple-600 to-indigo-500' },
    { id: 'covers', title: 'Covers', icon: <Mic2 className="w-8 h-8" />, color: 'from-emerald-600 to-teal-500' },
    { id: 'devotions', title: 'Devotions', icon: <BookOpen className="w-8 h-8" />, color: 'from-amber-600 to-yellow-500' },
];



const MoodSection = () => {
    const [activeMood, setActiveMood] = useState('all');

    // YouTube Channel URL
    const CHANNEL_URL = "https://www.youtube.com/@thivyapalanjonathan1887";

    const getYoutubeSearchLink = (moodId) => {
        if (moodId === 'all') return CHANNEL_URL;
        return `${CHANNEL_URL}/search?query=${moodId}`;
    };

    return (

        <section id="moods" className="py-12 bg-primary-bg">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-heading mb-8 text-center">
                    Find Music by Your Mood
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Mood Grid (Left) */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {moods.map((mood, index) => (
                            <motion.div
                                key={mood.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setActiveMood(activeMood === mood.id ? 'all' : mood.id)}
                                className={`relative overflow-hidden group cursor-pointer rounded-xl h-32 sm:h-40 transition-all duration-300 border-2 ${activeMood === mood.id ? 'border-accent shadow-[0_0_20px_rgba(46,204,143,0.3)]' : 'border-transparent'}`}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${mood.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-text-heading p-4 text-center">
                                    <div className={`bg-white/20 p-3 rounded-full mb-2 backdrop-blur-sm transition-transform duration-300 ${activeMood === mood.id ? 'scale-110 bg-accent text-primary-bg' : 'group-hover:scale-110'}`}>
                                        {React.cloneElement(mood.icon, { className: "w-6 h-6" })}
                                    </div>
                                    <h3 className="text-xl font-bold">{mood.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Featured Mood Card (Right) */}
                    <div className="lg:col-span-5 flex flex-col h-full min-h-[320px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeMood}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4 }}
                                className="h-full w-full rounded-2xl overflow-hidden relative bg-card-bg/30 border border-border-color backdrop-blur-md flex flex-col items-center justify-center text-center p-8 group"
                            >
                                {/* Dynamic Background Gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${activeMood === 'all' ? 'from-accent/5 to-transparent' : moods.find(m => m.id === activeMood)?.color} opacity-${activeMood === 'all' ? '10' : '20'} transition-all duration-500`} />

                                {/* Content */}
                                <div className="relative z-10 flex flex-col items-center gap-6 max-w-sm">
                                    <div className={`p-6 rounded-full bg-white/10 backdrop-blur-md shadow-xl ${activeMood === 'all' ? 'text-text-muted' : 'text-accent'}`}>
                                        {activeMood === 'all' ? <Music2 className="w-16 h-16" /> : moods.find(m => m.id === activeMood)?.icon}
                                    </div>

                                    <div>
                                        <h3 className="text-3xl font-heading font-bold text-text-heading mb-3">
                                            {activeMood === 'all' ? 'Discover Your Sound' : `${moods.find(m => m.id === activeMood)?.title} Collection`}
                                        </h3>
                                        <p className="text-text-body text-lg leading-relaxed">
                                            {activeMood === 'all'
                                                ? "Select a mood from the grid to explore our curated playlists and find the perfect worship experience for your heart."
                                                : `Immerse yourself in our hand-picked ${moods.find(m => m.id === activeMood)?.title} playlist. Experience spiritual depth through every note.`
                                            }
                                        </p>
                                    </div>

                                    <a
                                        href={getYoutubeSearchLink(activeMood)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-4 px-8 py-4 bg-accent hover:bg-accent-hover text-primary-bg font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-3"
                                    >
                                        <span>View on YouTube</span>
                                        <ExternalLink className="w-5 h-5" />
                                    </a>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MoodSection;
