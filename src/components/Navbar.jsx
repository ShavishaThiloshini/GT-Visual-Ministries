import React, { useState, useEffect } from 'react';
import { Menu, X, Music, Youtube } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#hero' },
        { name: 'About', href: '#about' },
        { name: 'Moods', href: '#moods' },
        { name: 'Popular', href: '#popular' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary-bg/95 backdrop-blur-sm shadow-md py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="#" className="flex items-center gap-2 text-text-heading font-heading font-bold text-xl md:text-2xl">
                    <img src="/logo.png" alt="GT Visual Ministries" className="w-10 h-10 rounded-full object-cover" />
                    <span>GT Visual Ministries</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-text-body hover:text-accent transition-colors duration-200 font-medium"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="https://www.youtube.com/@thivyapalanjonathan1887"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-primary-bg px-5 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                    >
                        <Youtube className="w-5 h-5" />
                        <span>Subscribe</span>
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-text-heading"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-secondary-bg/95 backdrop-blur-md border-t border-border-color p-6 flex flex-col gap-4 shadow-lg">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-text-body hover:text-accent text-lg font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex justify-center items-center gap-2 bg-accent hover:bg-accent-hover text-primary-bg px-5 py-3 rounded-full font-semibold mt-2"
                        onClick={() => setIsOpen(false)}
                    >
                        <Youtube className="w-5 h-5" />
                        <span>Subscribe</span>
                    </a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
