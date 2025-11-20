import React from 'react';
import { LINKS } from '../constants';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-dark text-white/80 py-12 font-roboto">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 border-b border-white/10 pb-8">
                    <div className="col-span-1 md:col-span-2">
                        <h4 className="text-white text-xl font-bold font-inter mb-4">ВНЕШТОРГ КОНСЬЕРЖ СЕРВИС</h4>
                        <p className="text-sm leading-relaxed max-w-md text-secondary">
                            Комплексное сопровождение бизнеса с зарубежными партнерами. 
                            Легальность, надежность, профессионализм.
                        </p>
                    </div>
                    
                    <div>
                        <h5 className="text-white font-semibold mb-4">Компания</h5>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#about" className="hover:text-secondary transition-colors">О компании</a></li>
                            <li><a href="#services" className="hover:text-secondary transition-colors">Услуги</a></li>
                            <li><span className="text-white/50">Собственный склад</span></li>
                            <li><span className="text-white/50">Работаем официально</span></li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="text-white font-semibold mb-4">Связь</h5>
                        <ul className="space-y-2 text-sm">
                            <li><a href={LINKS.WHATSAPP} className="hover:text-secondary transition-colors">WhatsApp</a></li>
                            <li><a href={LINKS.TELEGRAM} className="hover:text-secondary transition-colors">Telegram</a></li>
                            <li className="pt-2 text-white/50">{LINKS.ADDRESS}</li>
                        </ul>
                    </div>
                </div>
                
                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
                    <p>&copy; {new Date().getFullYear()} ВНЕШТОРГ КОНСЬЕРЖ СЕРВИС. Все права защищены.</p>
                    <p className="mt-2 md:mt-0">Легальный импорт и сопровождение бизнеса</p>
                </div>
            </div>
        </footer>
    );
};