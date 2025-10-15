
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white dark:bg-gray-800 shadow-inner mt-auto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">G-Store</h3>
                        <p className="text-gray-600 dark:text-gray-400">Your one-stop shop for the future.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3 text-gray-800 dark:text-gray-200">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Home</Link></li>
                            <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">About</Link></li>
                            <li><Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-primary-500">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3 text-gray-800 dark:text-gray-200">Follow Us</h4>
                        <div className="flex space-x-4">
                            {/* SVG Icons for Social Media */}
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                    <p>&copy; {new Date().getFullYear()} G-Store. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
