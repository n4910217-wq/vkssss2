import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';

const App: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
                <Hero />
                <About />
                <Services />
                <Contacts />
            </main>
            <Footer />
        </div>
    );
};

export default App;