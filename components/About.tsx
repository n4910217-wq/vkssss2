import React from 'react';
import { CheckCircle2, ShieldCheck, Building2, FileCheck } from 'lucide-react';
import { COMPANY_FEATURES } from '../constants';

export const About: React.FC = () => {
    return (
        <section id="about" className="py-20 lg:py-28 bg-white">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6 font-inter">
                            О компании <span className="text-primary">ВКС</span>
                        </h2>
                        <div className="w-20 h-1 bg-secondary mb-8"></div>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6 font-roboto">
                            ВНЕШТОРГ КОНСЬЕРЖ СЕРВИС — это надежный партнер для предпринимателей, работающих с зарубежными товарами. Мы специализируемся на создании прозрачных цепочек поставок, обеспечивая полную легальность вашего бизнеса.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed font-roboto">
                            Наша миссия — избавить вас от бюрократии, рисков на таможне и проблем с документами. Мы предоставляем инфраструктуру крупного импортера для вашего бизнеса, независимо от его масштаба.
                        </p>
                    </div>

                    <div className="lg:w-1/2 w-full">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {COMPANY_FEATURES.map((feature, index) => (
                                <div 
                                    key={index} 
                                    className="p-6 bg-background border border-secondary/20 rounded-sm hover:shadow-lg transition-shadow group"
                                >
                                    <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                                        {index === 0 && <Building2 size={32} />}
                                        {index === 1 && <FileCheck size={32} />}
                                        {index === 2 && <ShieldCheck size={32} />}
                                        {index === 3 && <CheckCircle2 size={32} />}
                                    </div>
                                    <h3 className="text-lg font-semibold text-dark">{feature}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};