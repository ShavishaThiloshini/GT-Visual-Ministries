import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const videos = [
    {
        id: 1,
        title: "Pullanaiyil Piranthavaraam",
        artist: "Rev. G. Thivyapalan",
        views: "Featured Song",
        thumbnail: "https://images.unsplash.com/photo-1513297887119-d46091b24bfa?q=80&w=2070&auto=format&fit=crop", // Christmas ornaments/Nativity feel
        link: "https://youtu.be/MYqwedeBAIo?si=bGsVthxiG0RD92Me"
    },
    {
        id: 2,
        title: "Thevapalan Piranthaar",
        artist: "Rev. G. Thivyapalan",
        views: "Christmas Special",
        thumbnail: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=2070&auto=format&fit=crop", // Christmas/Star
        link: "https://youtu.be/eB39xfziClw?si=cWHzoiW-K2xQxgUC"
    },
    {
        id: 3,
        title: "Vaanaththula Oru Vinmeen Vandhu",
        artist: "Rev. G. Thivyapalan",
        views: "Popular",
        thumbnail: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=2087&auto=format&fit=crop", // Starry Night theme
        link: "https://youtu.be/fc1tiXCLQkM?si=PZe0X2GF4FRqBQtC"
    },
];

const PopularVideos = () => {
    return (
        <section id="popular" className="py-20 bg-secondary-bg">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-heading mb-12 text-center">
                    Popular on the Channel
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {videos.map((video, index) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-card-bg rounded-xl overflow-hidden shadow-lg border border-border-color group cursor-pointer"
                        >
                            <a href={video.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                                <div className="relative aspect-video">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                                        <div className="bg-accent text-primary-bg p-3 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300">
                                            <Play className="w-6 h-6 fill-current ml-1" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-xl font-bold text-text-heading mb-2 group-hover:text-accent transition-colors">
                                        {video.title}
                                    </h3>
                                    <p className="text-sm text-text-muted mb-1">{video.artist}</p>
                                    <p className="text-xs text-accent font-medium uppercase tracking-wider">{video.views}</p>
                                </div>
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularVideos;
