import { ChefHat } from 'lucide-react';

export const Logo = ({ className = "" }: { className?: string }) => {
    return (
        <div className={`flex items-center select-none ${className}`}>
            {/* Abstract Rolling Pin Shape */}
            <div className="bg-brand-green h-8 rounded-full flex items-center px-4 relative shadow-sm">
                {/* Left Handle (Simulated) */}
                <div className="absolute -left-1 w-3 h-4 bg-brand-green rounded-l-md top-1/2 -translate-y-1/2" />

                {/* Text Content */}
                <div className="flex items-center gap-2 text-white">
                    <ChefHat size={18} strokeWidth={2.5} />
                    <h1 className="font-display font-bold text-xl tracking-wide leading-none" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
                        J.C <span className="text-black inline-block transform -rotate-2 mx-1">Liam's</span>
                    </h1>
                </div>

                {/* Right Handle (Simulated) */}
                <div className="absolute -right-1 w-3 h-4 bg-brand-green rounded-r-md top-1/2 -translate-y-1/2" />
            </div>
            <span className="ml-2 font-serif italic text-brand-green font-medium">Cake Shop</span>
        </div>
    );
};
