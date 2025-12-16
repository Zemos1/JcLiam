import { Facebook, Mail, Phone } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-brand-green/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="bg-white/10 p-2 rounded-lg inline-block">
                            {/* Simplified logo for dark mode if needed, or just text */}
                            <h3 className="text-2xl font-display font-bold text-white">
                                J.C <span className="text-brand-green">Liam's</span>
                            </h3>
                            <p className="text-sm text-gray-300 italic">Cake Shop</p>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Crafting personalized cakes for birthdays, weddings, and all your special celebrations. Best and affordable!
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-brand-green">Get in Touch</h4>
                        <ul className="space-y-4">
                            <li>
                                <a href="tel:09260238445" className="flex items-center gap-3 text-gray-300 hover:text-white group">
                                    <span className="p-2 bg-gray-800 rounded-full group-hover:bg-brand-green transition-colors">
                                        <Phone size={18} className="text-brand-green group-hover:text-white" />
                                    </span>
                                    0926-023-8445
                                </a>
                            </li>
                            <li>
                                <a href="mailto:jcliamcakeshop@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-white group">
                                    <span className="p-2 bg-gray-800 rounded-full group-hover:bg-brand-green transition-colors">
                                        <Mail size={18} className="text-brand-green group-hover:text-white" />
                                    </span>
                                    jcliamcakeshop@gmail.com
                                </a>
                            </li>
                            <li>
                                <a href="https://www.facebook.com/BestAndAffordableCake/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-white group">
                                    <span className="p-2 bg-gray-800 rounded-full group-hover:bg-brand-green transition-colors">
                                        <Facebook size={18} className="text-brand-green group-hover:text-white" />
                                    </span>
                                    BestAndAffordableCake
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-brand-green">We Offer</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>• Custom Birthday Cakes</li>
                            <li>• Wedding Cakes</li>
                            <li>• Character Cakes</li>
                            <li>• Cupcakes & Pastries</li>
                            <li>• Rush Orders</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} J.C Liam's Cake Shop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
