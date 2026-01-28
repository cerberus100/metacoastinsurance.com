import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, HeartHandshake, Phone } from "lucide-react";

export const metadata = {
    title: "About Us | Meta Coast Insurance",
    description: "Meta Coast helps you compare Medicare options with clarity and care. We explain what changes, what matters, and what you can ignore.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white text-slate-900">

            {/* 2-Column Hero / Mission Section */}
            <section className="container mx-auto px-4 md:px-6 py-14 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left: Copy */}
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold text-brand-navy tracking-tight leading-tight">
                            Medicare guidance, explained clearly.
                        </h1>

                        <div className="space-y-5 text-lg text-slate-600 leading-relaxed md:pr-10">
                            <p>
                                At Meta Coast, we help you compare Medicare options with clarity and care. We explain what changes, what matters, and what you can ignore—so you can make a confident decision.
                            </p>
                            <p>
                                We focus on the details that actually affect your coverage: your doctors, prescriptions, budget, and what plans are available in your area. When you’re ready, we handle the next steps and stay available after enrollment.
                            </p>
                            <p>
                                Our service continues year-round with questions, plan changes, and an annual review to confirm your coverage still fits.
                            </p>
                        </div>
                    </div>

                    {/* Right: Premium Image Treatment */}
                    <div className="relative h-[400px] lg:h-[500px] w-full bg-slate-100 rounded-2xl overflow-hidden shadow-lg border border-slate-100">
                        <Image
                            src="/assets/missionstatmentphoto.png"
                            alt="Meta Coast Mission"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </section>

            {/* Why Choose Meta Coast? */}
            <section className="bg-slate-50 py-16 lg:py-20 border-y border-slate-100">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-3xl font-bold text-brand-navy mb-4">Why Choose Meta Coast?</h2>
                        <p className="text-lg text-slate-600">
                            Licensed guidance, clear comparisons, and support that continues after enrollment.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-brand-navy/5 rounded-lg flex items-center justify-center mb-6">
                                <Image
                                    src="/assets/icons/icon_licensed_guidance.png"
                                    alt="Licensed Guidance"
                                    width={32}
                                    height={32}
                                    className="w-6 h-6 md:w-8 md:h-8 object-contain"
                                />
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3">Licensed Guidance</h3>
                            <p className="text-slate-600 leading-relaxed">
                                We explain Medicare options in plain language and follow compliant processes—so your decision is informed and documented.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-brand-navy/5 rounded-lg flex items-center justify-center mb-6">
                                <Image
                                    src="/assets/icons/icon_local_plan_knowledge.png"
                                    alt="Local Plan Knowledge"
                                    width={32}
                                    height={32}
                                    className="w-6 h-6 md:w-8 md:h-8 object-contain"
                                />
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3">Local Plan Knowledge</h3>
                            <p className="text-slate-600 leading-relaxed">
                                We stay current on plan availability in your area, including network and formulary considerations that can affect real costs.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-brand-navy/5 rounded-lg flex items-center justify-center mb-6">
                                <Image
                                    src="/assets/icons/icon_client_first.png"
                                    alt="Client-First Recommendations"
                                    width={32}
                                    height={32}
                                    className="w-6 h-6 md:w-8 md:h-8 object-contain"
                                />
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3">Client-First Recommendations</h3>
                            <p className="text-slate-600 leading-relaxed">
                                If a plan doesn’t fit your needs, we’ll tell you. Recommendations are based on your situation—not pressure or hype.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-brand-navy/5 rounded-lg flex items-center justify-center mb-6">
                                <Image
                                    src="/assets/icons/icon_support_after_enrollment.png"
                                    alt="Support After Enrollment"
                                    width={32}
                                    height={32}
                                    className="w-6 h-6 md:w-8 md:h-8 object-contain"
                                />
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3">Support After Enrollment</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Questions don’t stop after you enroll. We help with updates, plan changes, and an annual review to confirm your coverage still matches your needs.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Calm CTA Section */}
            <section className="py-20 container mx-auto px-4 md:px-6 text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold text-brand-navy mb-4">Want a second set of eyes on your coverage?</h2>
                    <p className="text-lg text-slate-600 mb-10">
                        We can review your current plan and walk through options available in your area.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white bg-brand-navy rounded-lg hover:bg-opacity-90 transition-all shadow-sm"
                        >
                            Schedule a Medicare Review
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-brand-navy bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 transition-all"
                        >
                            Contact Us
                        </Link>
                    </div>

                    <p className="text-xs text-slate-400 max-w-lg mx-auto leading-normal">
                        Meta Coast is an insurance brokerage. Not affiliated with the U.S. government or the federal Medicare program.
                    </p>
                </div>
            </section>

        </main>
    );
}
