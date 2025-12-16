import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link to="/" className="flex-shrink-0">
                        <Logo />
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-brand-green font-medium transition-colors">Home</Link>
                        <Link to="/order" className="text-gray-700 hover:text-brand-green font-medium transition-colors">Order Cake</Link>

                        <a href="tel:09260238445" className="flex items-center gap-2 text-brand-green font-bold bg-green-50 px-4 py-2 rounded-full hover:bg-green-100 transition-colors border border-green-100">
                            <Phone size={18} fill="currentColor" className="text-brand-green" />
                            <span>0926-023-8445</span>
                        </a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600 hover:text-brand-green">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="px-4 pt-2 pb-4 space-y-2">
                        <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-brand-green hover:bg-green-50">Home</Link>
                        <Link to="/order" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-brand-green hover:bg-green-50">Order Cake</Link>
                        <a href="tel:09260238445" className="block px-3 py-3 rounded-lg text-base font-medium text-brand-green bg-green-50">
                            Call Need Help? 0926-023-8445
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};
