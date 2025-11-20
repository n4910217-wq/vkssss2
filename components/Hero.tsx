import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { LINKS } from '../constants';

export const Hero: React.FC = () => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden bg-background">
            {/* Background decorative element */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E8E0D6] skew-x-12 translate-x-32 z-0 hidden lg:block" />
            
            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="max-w-3xl">
                    <div className="inline-block mb-4 px-3 py-1 bg-secondary/20 border border-secondary text-dark text-xs font-bold tracking-widest uppercase rounded-full">
                        Профессиональный ВЭД
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-inter text-dark mb-6 leading-tight">
                        Легальный импорт <br/>
                        <span className="text-primary">и сопровождение бизнеса</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed font-roboto">
                        ВКС — ваш единый партнёр для честного и безопасного бизнеса. 
                        Берем на себя все вопросы логистики, таможни и сертификации.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a 
                            href={LINKS.WHATSAPP}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-primary hover:bg-[#633f25] text-white px-8 py-4 rounded-sm font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 group"
                        >
                            <MessageCircle size={20} />
                            Получить консультацию
                        </a>
                        <a 
                            href={LINKS.TELEGRAM}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-transparent border-2 border-dark/10 hover:border-primary text-dark hover:text-primary px-8 py-4 rounded-sm font-semibold text-lg transition-all flex items-center justify-center gap-3"
                        >
                            Telegram канал
                            <ArrowRight size={20} />
                        </a>
                    </div>

                    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-dark/10 pt-8">
                        <div>
                            <span className="block text-2xl font-bold text-primary">25+</span>
                            <span className="text-sm text-gray-600">лет опыта</span>
                        </div>
                        <div>
                            <span className="block text-2xl font-bold text-primary">100%</span>
                            <span className="text-sm text-gray-600">легально</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};