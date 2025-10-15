
import React from 'react';
import { Link } from 'react-router-dom';

const HeroBanner: React.FC = () => {
    return (
        <div className="relative bg-gradient-to-r from-primary-500 to-primary-700 dark:from-primary-800 dark:to-primary-900 text-white rounded-lg shadow-2xl p-8 md:p-12 overflow-hidden">
            <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Step Into The Future</h1>
                <p className="mt-4 text-lg md:text-xl max-w-2xl text-primary-100 dark:text-primary-300">
                    Discover our collection of next-gen gadgets designed to revolutionize your world.
                </p>
                <Link to="/" onClick={() => document.querySelector('section')?.scrollIntoView({ behavior: 'smooth' })} className="mt-8 inline-block bg-white text-primary-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-100 transition-transform transform hover:scale-105">
                    Explore Products
                </Link>
            </div>
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 md:w-96 md:h-96 opacity-20">
                <div className="absolute inset-0 bg-primary-400 dark:bg-primary-600 rounded-full animate-pulse"></div>
                <div style={{ transform: 'rotate(45deg)' }} className="absolute inset-8 bg-white/20 rounded-full animate-spin-slow"></div>
            </div>
             <style>{`
                @keyframes spin-slow {
                    from { transform: rotate(45deg); }
                    to { transform: rotate(405deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 15s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default HeroBanner;
