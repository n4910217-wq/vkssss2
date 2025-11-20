'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, MessageCircle } from 'lucide-react';
import { NAV_LINKS, LINKS } from '../constants';

export const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <header 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-black/5 ${
                isScrolled || isMobileMenuOpen ? 'bg-background/95 backdrop-blur-md py-4 shadow-sm' : 'bg-background py-6'
            }`}
        >
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                {/* Logo Area */}
                <div className="flex flex-col">
                    <a 
                        href="#home" 
                        onClick={(e) => scrollToSection(e, '#home')}
                        className="text-lg md:text-xl font-bold font-inter tracking-wide text-dark leading-tight hover:opacity-80 transition-opacity"
                    >
                        ВНЕШТОРГ<br className="hidden md:block" />
                        <span className="text-primary"> КОНСЬЕРЖ СЕРВИС</span>
                    </a>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => scrollToSection(e, link.href)}
                            className="text-sm uppercase tracking-wider font-medium text-dark hover:text-primary transition-colors relative group"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </nav>

                {/* CTA Area */}
                <div className="hidden lg:flex flex-col items-end gap-1">
                    <a 
                        href={LINKS.WHATSAPP} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-sm text-sm font-semibold tracking-wide transition-all shadow-sm hover:shadow-md flex items-center gap-2"
                    >
                        <MessageCircle size={16} />
                        Консультация
                    </a>
                    <a 
                        href={LINKS.TELEGRAM} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-primary font-medium hover:text-dark flex items-center gap-1 transition-colors"
                    >
                        Telegram <ExternalLink size={10} />
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                    className="lg:hidden text-dark p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Меню"
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-background border-b border-secondary/30 shadow-lg lg:hidden flex flex-col p-6 gap-6 animate-fade-in-down">
                    <nav className="flex flex-col gap-4">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.href)}
                                className="text-lg font-medium text-dark py-2 border-b border-black/5"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <div className="flex flex-col gap-4 pt-2">
                        <a 
                            href={LINKS.WHATSAPP} 
                            className="bg-primary text-white w-full py-3 rounded-sm text-center font-semibold"
                        >
                            Консультация WhatsApp
                        </a>
                        <a 
                            href={LINKS.TELEGRAM} 
                            className="text-primary text-center font-medium"
                        >
                            Перейти в Telegram канал
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};