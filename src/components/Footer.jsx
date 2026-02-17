import React from 'react';
import { Music, Youtube, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary-bg text-text-body py-12 border-t border-border-color">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <a href="#" className="flex items-center gap-2 text-text-heading font-heading font-bold text-xl mb-4">
                            <img src="/logo.png" alt="GT Visual Ministries" className="w-8 h-8 rounded-full object-cover" />
                            <span>GT Visual Ministries</span>
                        </a>
                        <p className="text-sm text-text-muted leading-relaxed">
                            Bringing spiritual depth and visual beauty to worship music.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-text-heading font-bold mb-4">Explore</h4>
                        <ul className="space-y-2">
                            <li><a href="#hero" className="text-sm hover:text-accent transition-colors">Home</a></li>
                            <li><a href="#about" className="text-sm hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="#moods" className="text-sm hover:text-accent transition-colors">Moods</a></li>
                            <li><a href="#popular" className="text-sm hover:text-accent transition-colors">Popular Videos</a></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-text-heading font-bold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-sm hover:text-accent transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-sm hover:text-accent transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-sm hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-text-heading font-bold mb-4">Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="https://www.youtube.com/@thivyapalanjonathan1887" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-card-bg flex items-center justify-center hover:bg-accent hover:text-primary-bg transition-colors">
                                <Youtube className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-card-bg flex items-center justify-center hover:bg-accent hover:text-primary-bg transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-border-color pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-text-muted">
                    <p>&copy; {new Date().getFullYear()} GT Visual Ministries. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Designed with spirit & code.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
