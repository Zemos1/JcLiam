import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Cake, ShieldCheck, Heart, ChevronLeft, Star } from 'lucide-react';

const showcaseItems = [
    {
        src: '/images/cake-6.png',
        title: 'Jungle Safari Adventure',
        description: 'A 3-tier masterpiece featuring hand-sculpted edible animals, lush fondant leaves, and intricate wood textures. Perfect for the little explorer!'
    },
    {
        src: '/images/cake-7.png',
        title: 'Bahay Kubo Fiesta',
        description: 'Celebrating Filipino tradition with this vibrant cake. Complete with a 3D Bahay Kubo topper and playful characters like "Dave the Carabao".'
    },
    {
        src: '/images/cake-8.png',
        title: 'Butterfly Garden',
        description: 'Elegant and whimsical. Smooth buttercream finish adorned with gold balls and delicate paper butterflies fluttering around a custom name topper.'
    },
    {
        src: '/images/cake-9.png',
        title: 'Floral Butterfly Fantasy',
        description: 'A stunning two-tone cake blending soft pinks and purples. Features realistic wafer paper flowers and gold-accented text for a truly magical birthday.'
    },
    {
        src: '/images/cake-10.png',
        title: 'Enchanted Fairy Mushroom',
        description: 'Straight out of a storybook! A charming mushroom house base topped with an adorable fairy figurine, surrounded by pastel flowers.'
    },
    {
        src: '/images/cake-1.png',
        title: 'Royalty Pink Princess',
        description: 'Fit for a queen. Quilted fondant texture with gold bead accents, a majestic crown topper, and personalized name plaque in classic pink.'
    },
    {
        src: '/images/cake-2.png',
        title: 'Candy Land Dream',
        description: 'Sweet overload! Dripping with pastel glaze and topped with giant lollipops, donuts, and macarons. A sugary delight for the eyes and tastebuds.'
    },
    {
        src: '/images/cake-5.png',
        title: 'Little Prince Celebration',
        description: 'Regal blue and white tones with a gold crown centerpiece. Detailed with gold baroque scrolls and a bold number "1" for a first birthday.'
    }
];

export const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === showcaseItems.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? showcaseItems.length - 1 : prev - 1));
    };

    // Auto-advance slide
    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="relative bg-[#f8fafc] py-20 lg:py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="text-center md:text-left">
                            <span className="inline-block py-2 px-4 rounded-full bg-green-100 text-brand-green font-bold text-sm mb-6 animate-pulse">
                                ★ Best & Affordable Custom Cakes
                            </span>
                            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-gray-900 leading-tight mb-6">
                                Bakes for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-green-600">Great Moments</span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed">
                                Personalized cakes tailored to your taste and theme. Make your birthdays, weddings, and parties unforgettable.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <Link to="/order" className="inline-flex justify-center items-center px-8 py-4 text-lg font-bold rounded-xl text-white bg-brand-green hover:bg-green-600 transition-all shadow-lg hover:shadow-green-500/30 hover:-translate-y-1">
                                    Order Cake <ChevronRight className="ml-2" size={24} />
                                </Link>
                                <a href="https://www.facebook.com/BestAndAffordableCake/" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center px-8 py-4 text-lg font-bold rounded-xl text-gray-700 bg-white border-2 border-gray-200 hover:border-brand-green/50 hover:text-brand-green transition-all">
                                    View Gallery
                                </a>
                            </div>
                        </div>
                        <div className="relative group perspective-1000">
                            <div className="absolute inset-0 bg-brand-green/20 blur-[100px] rounded-full transform -translate-y-10"></div>
                            <div className="relative transform group-hover:rotate-y-12 transition-transform duration-700 ease-out preserve-3d">
                                {/* Using the user uploaded logo/image */}
                                <img
                                    src="/logo.jpg"
                                    alt="J.C Liam's Cake Shop"
                                    className="relative rounded-3xl shadow-2xl border-2 border-white w-full object-cover max-w-md mx-auto transform rotate-2 group-hover:rotate-0 transition-all"
                                />
                                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce hidden md:block">
                                    <div className="flex items-center gap-2">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white"></div>
                                            ))}
                                        </div>
                                        <div className="text-xs font-bold text-gray-800">
                                            500+ Happy<br />Customers
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Carousel Showcase Section */}
            <section className="py-20 bg-green-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-brand-green font-bold tracking-wider uppercase text-sm">Portfolio</span>
                        <h2 className="text-4xl font-display font-bold text-gray-900 mt-2 mb-4">Our Recent Creations</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Take a look at some of our masterpiece cakes designed for special moments.</p>
                    </div>

                    <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                        <div className="grid md:grid-cols-2">
                            {/* Image Side */}
                            <div className="relative h-[400px] md:h-[500px] bg-gray-100">
                                <img
                                    src={showcaseItems[currentSlide].src}
                                    alt={showcaseItems[currentSlide].title}
                                    className="w-full h-full object-cover transition-all duration-500"
                                />
                                {/* Navigation Buttons (Mobile overlay / Desktop absolute) */}
                                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 z-10">
                                    <button onClick={prevSlide} className="p-2 bg-white/80 hover:bg-white rounded-full text-brand-green shadow-lg transition-all hover:scale-110">
                                        <ChevronLeft size={24} />
                                    </button>
                                    <button onClick={nextSlide} className="p-2 bg-white/80 hover:bg-white rounded-full text-brand-green shadow-lg transition-all hover:scale-110">
                                        <ChevronRight size={24} />
                                    </button>
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="p-8 md:p-12 flex flex-col justify-center relative">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
                                    <div
                                        className="h-full bg-brand-green transition-all duration-500 will-change-[width]"
                                        style={{ width: `${((currentSlide + 1) / showcaseItems.length) * 100}%` }}
                                    ></div>
                                </div>

                                <span className="text-brand-green font-bold text-sm tracking-wide mb-2 flex items-center gap-2">
                                    <Star size={14} fill="currentColor" />
                                    Featured Design {currentSlide + 1}/{showcaseItems.length}
                                </span>

                                <h3 className="text-3xl font-display font-bold text-gray-900 mb-6 transition-all duration-300">
                                    {showcaseItems[currentSlide].title}
                                </h3>

                                <p className="text-gray-600 leading-relaxed text-lg mb-8">
                                    {showcaseItems[currentSlide].description}
                                </p>

                                <div className="mt-auto">
                                    <Link to="/order" className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-brand-green transition-colors shadow-lg shadow-gray-200">
                                        I want a cake like this!
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-2 mt-8">
                        {showcaseItems.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentSlide(idx)}
                                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentSlide === idx ? 'bg-brand-green w-8' : 'bg-gray-300 hover:bg-gray-400'
                                    }`}
                            />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <a href="https://www.facebook.com/BestAndAffordableCake/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-brand-green font-semibold hover:text-green-700 transition-colors">
                            See full gallery on Facebook <ChevronRight size={20} />
                        </a>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Why Choose Us?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">We don't just bake cakes; we create edible art that tastes as good as it looks.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {[
                            { title: 'Custom Designs', desc: 'Bring us your idea, and we will sculpt it into a delicious reality.', icon: Cake },
                            { title: 'Quality Ingredients', desc: 'We never compromise on quality. Fresh, premium ingredients only.', icon: ShieldCheck },
                            { title: 'Made with Love', desc: 'A family-owned business that pours heart into every batter.', icon: Heart }
                        ].map((feature, idx) => (
                            <div key={idx} className="p-10 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-green/20 transition-all duration-300 group">
                                <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                                    <feature.icon className="text-brand-green" size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};
