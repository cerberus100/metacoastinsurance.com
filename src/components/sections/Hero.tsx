import Link from "next/link";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative bg-brand-navy min-h-[600px] flex items-center overflow-hidden">
            {/* Background Pattern/Gradient */}
            {/* Background Pattern/Gradient - Reduced opacity to see image */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-brand-navy/20 z-10" />

            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/metacoastfamily.png"
                    alt="Family enjoying future security"
                    fill
                    className="object-cover object-center translate-x-1/4 sm:translate-x-0"
                    priority
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-10">
                <div className="max-w-2xl text-white space-y-8">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                        Health Coverage <br className="hidden sm:block" />
                        <span className="text-brand-silver">Built for Your Future.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-brand-silver/90 font-light leading-relaxed">
                        At Meta Coast, we’re connecting our clients to the future—through knowledge, clarity, and client-first care.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link
                            href="/medicare-advantage"
                            className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-brand-navy bg-white rounded-lg hover:bg-brand-silver transition-all shadow-lg hover:shadow-xl"
                        >
                            View Plans
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-white border-2 border-white/20 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-all"
                        >
                            Speak with an Agent
                        </Link>
                    </div>

                    <p className="text-xs text-brand-silver/60 pt-4">
                        We do not offer every plan available in your area. Any information we provide is limited to the plans we represent.
                    </p>
                </div>
            </div>
        </section>
    );
}
