'use client';

import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Send } from 'lucide-react';
import { LINKS } from '../constants';

export const Contacts: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        comment: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real Next.js app, this would be a server action or API route.
        // For this static demo, we'll redirect to WhatsApp with the pre-filled message.
        const message = `Здравствуйте, меня зовут ${formData.name}. ${formData.comment} (Телефон: ${formData.phone})`;
        const whatsappUrl = `https://wa.me/79038911468?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section id="contacts" className="py-20 lg:py-28 bg-white">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Info Side */}
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-8">Контакты</h2>
                        
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-background p-3 rounded-full text-primary">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">Наш офис</p>
                                    <p className="text-xl text-dark font-medium max-w-xs">{LINKS.ADDRESS}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-background p-3 rounded-full text-primary">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">Телефон</p>
                                    <a href={`tel:${LINKS.PHONE_DISPLAY}`} className="text-xl text-dark font-medium hover:text-primary transition-colors">
                                        {LINKS.PHONE_DISPLAY}
                                    </a>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4 mt-8">
                                <a 
                                    href={LINKS.WHATSAPP} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="bg-[#25D366] text-white px-6 py-3 rounded-sm font-medium flex items-center justify-center gap-2 hover:bg-[#1ebc57] transition-colors"
                                >
                                    <MessageSquare size={20} /> Написать в WhatsApp
                                </a>
                                <a 
                                    href={LINKS.TELEGRAM} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="bg-[#229ED9] text-white px-6 py-3 rounded-sm font-medium flex items-center justify-center gap-2 hover:bg-[#1c8abf] transition-colors"
                                >
                                    <Send size={20} /> Написать в Telegram
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:w-1/2 bg-background p-8 md:p-10 rounded-sm border border-secondary/20">
                        <h3 className="text-2xl font-bold text-dark mb-2">Оставить заявку</h3>
                        <p className="text-gray-600 mb-6">Заполните форму, и мы свяжемся с вами в ближайшее время.</p>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-dark mb-1">Ваше имя</label>
                                <input 
                                    type="text" 
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white"
                                    placeholder="Иван Иванов"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-dark mb-1">Телефон</label>
                                <input 
                                    type="tel" 
                                    id="phone"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white"
                                    placeholder="+7 (999) 000-00-00"
                                />
                            </div>
                            <div>
                                <label htmlFor="comment" className="block text-sm font-medium text-dark mb-1">Комментарий</label>
                                <textarea 
                                    id="comment"
                                    name="comment"
                                    rows={4}
                                    value={formData.comment}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors bg-white resize-none"
                                    placeholder="Интересует импорт из Китая..."
                                />
                            </div>
                            <button 
                                type="submit" 
                                className="w-full bg-primary text-white font-bold py-3 rounded-sm hover:bg-[#633f25] transition-all mt-2 shadow-sm"
                            >
                                Отправить заявку
                            </button>
                            <p className="text-xs text-gray-500 text-center mt-4">
                                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};