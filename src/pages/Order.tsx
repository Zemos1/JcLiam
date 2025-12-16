import { useState } from 'react';
import { Send, Calendar, User, Phone, FileText, CakeSlice, Info } from 'lucide-react';

export const Order = () => {
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        date: '',
        type: 'Birthday Cake',
        flavor: 'Chocolate',
        description: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const subject = `Cake Order Inquiry - ${formData.name}`;
        const body = `
Hi J.C Liam's Cake Shop!

I want to order a cake. Here are my details:

📋 CUSTOMER INFO
Name: ${formData.name}
Phone: ${formData.contact}
Date Needed: ${formData.date}

🍰 CAKE DETAILS
Type: ${formData.type}
Flavor: ${formData.flavor}

📝 DESCRIPTION / THEME
${formData.description}

Please let me know the price and availability. Thank you!
        `.trim();

        window.location.href = `mailto:jcliamcakeshop@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-6xl w-full">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                    <div className="bg-brand-green px-8 py-8 text-white text-center">
                        <h2 className="text-4xl font-display font-bold">Start Your Order</h2>
                        <p className="mt-2 text-green-50 text-lg">Tell us about your dream cake and we'll make it happen.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 md:p-12">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

                            {/* Row 1: Contact & Date */}
                            <div className="md:col-span-1">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                    <input
                                        required
                                        type="text"
                                        className="pl-12 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green focus:bg-white outline-none transition-all"
                                        placeholder="Eg. Juan Dela Cruz"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-1">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Mobile Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                    <input
                                        required
                                        type="tel"
                                        className="pl-12 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green focus:bg-white outline-none transition-all"
                                        placeholder="0926-023-8445"
                                        value={formData.contact}
                                        onChange={e => setFormData({ ...formData, contact: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-1">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Date Needed</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                    <input
                                        required
                                        type="date"
                                        className="pl-12 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green focus:bg-white outline-none"
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Row 2: Cake Details */}
                            <div className="md:col-span-1">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Occasion / Type</label>
                                <div className="relative">
                                    <CakeSlice className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                    <select
                                        className="pl-12 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green focus:bg-white outline-none appearance-none"
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        <option>Birthday Cake</option>
                                        <option>Wedding Cake</option>
                                        <option>Christening Cake</option>
                                        <option>Cupcakes</option>
                                        <option>Custom/Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Flavor</label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {['Chocolate', 'Vanilla', 'Mocha', 'Red Velvet', 'Ube', 'Other'].map(flavor => (
                                        <button
                                            key={flavor}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, flavor })}
                                            className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${formData.flavor === flavor
                                                    ? 'bg-brand-green text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                }`}
                                        >
                                            {flavor}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Row 3: Description */}
                            <div className="md:col-span-3">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Design Request & Description</label>
                                <div className="relative">
                                    <FileText className="absolute left-4 top-4 text-gray-400" size={20} />
                                    <textarea
                                        required
                                        rows={5}
                                        className="pl-12 w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green focus:bg-white outline-none transition-all resize-none"
                                        placeholder="Describe the design, colors, theme, or any message on the cake..."
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    ></textarea>
                                </div>
                                <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                                    <Info size={16} />
                                    You can send reference photos after we reply to your email.
                                </p>
                            </div>
                        </div>

                        <div className="mt-10 flex justify-end">
                            <button
                                type="submit"
                                className="w-full md:w-auto px-12 py-4 bg-gray-900 text-white font-bold text-lg rounded-xl hover:bg-brand-green hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 group"
                            >
                                <Send size={24} className="group-hover:rotate-12 transition-transform" />
                                Send Inquiry via Email
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
