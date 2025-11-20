import React from 'react';
import { SERVICES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

export const Services: React.FC = () => {
    return (
        <section id="services" className="py-20 lg:py-28 bg-background">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Наши услуги</h2>
                    <p className="text-gray-600">Комплексные решения для вашего бизнеса. От закупки до полки магазина.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES.map((service, index) => (
                        <div 
                            key={index}
                            className="group bg-white p-8 rounded-sm shadow-sm border border-black/5 hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative overflow-hidden"
                        >
                            {/* Decorative hover accent */}
                            <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-500"></div>
                            
                            <h3 className="text-xl font-bold text-dark mb-4 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed mb-6 flex-grow font-roboto">
                                {service.description}
                            </p>
                            <div className="flex justify-end">
                                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-dark group-hover:bg-primary group-hover:text-white transition-colors">
                                    <ArrowUpRight size={20} />
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    {/* Special Card for Full Support */}
                    <div className="bg-primary text-white p-8 rounded-sm shadow-md flex flex-col justify-center items-center text-center col-span-1 md:col-span-2 lg:col-span-3 mt-4">
                        <h3 className="text-2xl font-bold mb-2">Комплексное сопровождение</h3>
                        <p className="text-secondary/80 max-w-xl mb-6">
                            Индивидуальный подход к каждому клиенту. Разработаем персональную стратегию импорта и легализации вашего товара.
                        </p>
                        <a href="#contacts" className="inline-block border-2 border-white/30 hover:bg-white hover:text-primary px-8 py-3 rounded-sm font-medium transition-all">
                            Обсудить проект
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};