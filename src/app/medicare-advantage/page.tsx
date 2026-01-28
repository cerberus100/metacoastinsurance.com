import Image from "next/image";
import Link from "next/link";
import {
    Check,
    X,
    ShieldCheck,
    ChevronDown,
    ClipboardList,
    Pill,
    MapPin,
    Users,
    Wallet,
    Plus,
    CircleDollarSign
} from "lucide-react";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
    title: "Medicare Advantage (Part C) | Meta Coast Insurance",
    description: "Compare Medicare Advantage plans. All-in-one coverage options with expert guidance on doctors, prescriptions, and costs.",
};

export default function MedicareAdvantagePage() {
    return (
        <main className="min-h-screen bg-white text-slate-900">
            {/* Custom Hero Section */}
            <section className="bg-brand-navy py-20 md:py-28 relative overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/assets/asian-agent-woman-medicare-c.png"
                        alt="Medicare Advantage Background"
                        fill
                        className="object-cover opacity-70"
                        priority
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0A192E_90%)] mix-blend-multiply opacity-80" />
                    <div className="absolute inset-0 bg-brand-navy/30" />
                </div>

                <div className="container max-w-6xl mx-auto px-4 md:px-6 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                        Medicare Advantage (Part C)
                    </h1>
                    <p className="text-xl md:text-2xl text-white font-medium mb-4 max-w-3xl mx-auto leading-relaxed text-balance">
                        All-in-one coverage offered by private insurance companies approved by Medicare.
                    </p>
                    <p className="text-lg text-brand-silver/90 max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
                        We’ll help you compare options based on doctors, prescriptions, and budget.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-brand-navy bg-brand-silver rounded-lg hover:bg-white transition-all shadow-md transform hover:-translate-y-0.5"
                        >
                            Schedule a Medicare Review
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border border-white/30 rounded-lg hover:bg-white/10 transition-all"
                        >
                            Contact Us
                        </Link>
                    </div>

                    {/* Quick Facts - Badge Style */}
                    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                        <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 text-brand-silver font-medium text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                            <span>Often includes Part D</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 text-brand-silver font-medium text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                            <span>Uses provider networks</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 text-brand-silver font-medium text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                            <span>Has an annual out-of-pocket maximum</span>
                        </div>
                    </div>
                </div>
                {/* Divider Line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5"></div>
            </section>

            <div className="container max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">

                    {/* Main Content Column */}
                    <div className="lg:col-span-8 space-y-20">

                        {/* What is MA? */}
                        <section>
                            <h2 className="text-3xl font-bold text-brand-navy mb-6">What is Medicare Advantage?</h2>
                            <div className="text-lg text-slate-600 leading-relaxed mb-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <p className="mb-4">
                                        Medicare Advantage plans (Part C) are an alternative to Original Medicare (Part A & B). You still have Medicare, but your coverage is managed through a private plan approved by Medicare.
                                    </p>
                                </div>
                                <div>
                                    <p>
                                        Most plans include prescription coverage (Part D) and may include extras like dental, vision, or hearing. You typically use a network of doctors and hospitals, and costs can vary by plan.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                                {/* Neutral Comparison Card 1 */}
                                <div className="bg-slate-50 p-7 rounded-xl border border-slate-200 h-full">
                                    <h3 className="font-bold text-brand-navy mb-5 flex items-center gap-2 text-lg">
                                        Often a good fit when:
                                    </h3>
                                    <ul className="space-y-4">
                                        {[
                                            "You want an annual out-of-pocket maximum",
                                            "Your doctors are in-network (or you’re flexible)",
                                            "You prefer bundled coverage and plan structure"
                                        ].map((item, i) => (
                                            <li key={i} className="text-slate-700 text-sm flex items-start gap-3">
                                                <Check className="w-4 h-4 text-brand-navy mt-0.5 shrink-0" />
                                                <span className="leading-snug">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                {/* Neutral Comparison Card 2 */}
                                <div className="bg-white p-7 rounded-xl border border-slate-200 h-full">
                                    <h3 className="font-bold text-slate-700 mb-5 flex items-center gap-2 text-lg">
                                        May not be ideal when:
                                    </h3>
                                    <ul className="space-y-4">
                                        {[
                                            "You need broad out-of-network flexibility",
                                            "You travel frequently and want fewer restrictions"
                                        ].map((item, i) => (
                                            <li key={i} className="text-slate-600 text-sm flex items-start gap-3">
                                                <span className="w-4 h-4 flex items-center justify-center font-bold text-[10px] bg-slate-100 rounded-full text-slate-400 mt-0.5 shrink-0 border border-slate-200">!</span>
                                                <span className="leading-snug">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* Common Features - 6 Mini Cards */}
                        <section>
                            <h2 className="text-3xl font-bold text-brand-navy mb-8">Common Features</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                {[
                                    { title: "One plan for A + B", desc: "Combines Part A + Part B coverage", icon: ShieldCheck },
                                    { title: "Often includes Part D", desc: "Usually includes prescription coverage", icon: Pill },
                                    { title: "Network rules vary", desc: "HMO and PPO rules differ", icon: Users },
                                    { title: "Financial Protection", desc: "Annual out-of-pocket maximum", icon: Wallet },
                                    { title: "Extras available", desc: "Dental, vision, and hearing often included", icon: Plus },
                                    { title: "Costs vary", desc: "Premiums and copays vary by plan", icon: CircleDollarSign },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 p-5 rounded-xl border border-slate-100 bg-white hover:border-brand-navy/10 hover:shadow-sm transition-all group">
                                        <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-brand-navy/5 transition-colors">
                                            <item.icon className="w-5 h-5 text-slate-400 group-hover:text-brand-navy transition-colors" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-brand-navy text-sm mb-1 tracking-tight">{item.title}</h3>
                                            <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-slate-400 italic">
                                Availability and benefits vary by plan and service area.
                            </p>
                        </section>

                        {/* How We Compare Plans */}
                        <section className="bg-slate-50 rounded-2xl p-10 border border-slate-100">
                            <h2 className="text-2xl font-bold text-brand-navy mb-2 text-center">How we compare plans</h2>
                            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
                                We document the comparison and explain tradeoffs in plain language.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                                {/* Connecting Line (Desktop) */}
                                <div className="hidden md:block absolute top-[22px] left-[16%] right-[16%] h-0.5 bg-slate-200/60 -z-10"></div>

                                <div className="text-center bg-slate-50 relative z-10 px-2 group">
                                    <div className="w-12 h-12 bg-white text-brand-navy rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-5 border-2 border-brand-navy/10 shadow-sm group-hover:border-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-all">1</div>
                                    <p className="font-bold text-brand-navy text-lg leading-tight mb-2">Confirm doctors <br />+ prescriptions</p>
                                    <p className="text-sm text-slate-500 leading-normal">We start with your providers, meds, and ZIP code.</p>
                                </div>
                                <div className="text-center bg-slate-50 relative z-10 px-2 group">
                                    <div className="w-12 h-12 bg-white text-brand-navy rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-5 border-2 border-brand-navy/10 shadow-sm group-hover:border-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-all">2</div>
                                    <p className="font-bold text-brand-navy text-lg leading-tight mb-2">Compare plans <br />available in your area</p>
                                    <p className="text-sm text-slate-500 leading-normal">We review plan types, networks, and coverage structure.</p>
                                </div>
                                <div className="text-center bg-slate-50 relative z-10 px-2 group">
                                    <div className="w-12 h-12 bg-white text-brand-navy rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-5 border-2 border-brand-navy/10 shadow-sm group-hover:border-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-all">3</div>
                                    <p className="font-bold text-brand-navy text-lg leading-tight mb-2">Review tradeoffs <br />and enroll if you choose</p>
                                    <p className="text-sm text-slate-500 leading-normal">You decide. We handle the enrollment steps if you move forward.</p>
                                </div>
                            </div>
                        </section>

                        {/* FAQs - Accordion */}
                        <section>
                            <div className="flex items-end justify-between mb-8">
                                <h2 className="text-3xl font-bold text-brand-navy">Frequently Asked Questions</h2>
                                <span className="text-xs text-slate-400 font-medium hidden md:block">Last updated: January 2026</span>
                            </div>
                            <div className="space-y-3">
                                {[
                                    {
                                        q: "What’s the difference between HMO and PPO?",
                                        a: "HMO plans usually require you to use network providers and get referrals for specialists. PPO plans offer more flexibility to see out-of-network doctors, usually at a higher cost, and often don’t require referrals."
                                    },
                                    {
                                        q: "Can I keep my doctor?",
                                        a: "It depends on the plan’s network. We check your specific doctors against the plan’s provider list before recommending any coverage to minimize disruption."
                                    },
                                    {
                                        q: "Do MA plans include Part D?",
                                        a: "Most Medicare Advantage plans include Part D prescription drug coverage (MAPD). If you choose a plan without drug coverage, you generally cannot buy a standalone Part D plan."
                                    },
                                    {
                                        q: "What is the out-of-pocket maximum?",
                                        a: "This is the most you’ll pay for covered Part A and Part B services in a year. Once you reach this limit, the plan pays 100% for covered services. Original Medicare has no such limit."
                                    },
                                    {
                                        q: "When can I enroll or change plans?",
                                        a: "You can join during your Initial Enrollment Period when you turn 65. The Annual Enrollment Period (Oct 15 – Dec 7) allows you to change plans. Other special periods may apply based on life events."
                                    },
                                    {
                                        q: "Are you affiliated with Medicare?",
                                        a: "No. Meta Coast is an insurance brokerage and is not affiliated with the U.S. government or the federal Medicare program."
                                    }
                                ].map((item, i) => (
                                    <details key={i} className="group border border-slate-100 rounded-lg open:border-brand-navy/10 open:bg-slate-50/50 transition-colors">
                                        <summary className="flex items-center justify-between cursor-pointer list-none p-5 text-lg font-bold text-brand-navy select-none">
                                            {item.q}
                                            <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-200" />
                                        </summary>
                                        <p className="text-slate-600 leading-relaxed px-5 pb-5 text-base max-w-3xl">
                                            {item.a}
                                        </p>
                                    </details>
                                ))}
                            </div>
                            <p className="text-xs text-slate-400 font-medium mt-6 md:hidden">Last updated: January 2026</p>
                        </section>

                        {/* Bottom CTA Band */}
                        <div className="pt-8">
                            <div className="bg-brand-navy rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]" />
                                <h2 className="text-3xl font-bold text-white mb-2 relative z-10">Want to compare options in your area?</h2>
                                <p className="text-brand-silver/80 mb-8 relative z-10">We’ll review options based on doctors, prescriptions, and budget.</p>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 relative z-10">
                                    <Link
                                        href="/contact"
                                        className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-brand-navy bg-white rounded-lg hover:bg-brand-silver transition-all shadow-sm"
                                    >
                                        Schedule a Medicare Review
                                    </Link>
                                    <Link
                                        href="/contact"
                                        className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white border border-white/20 rounded-lg hover:bg-white/10 transition-all"
                                    >
                                        Contact Us
                                    </Link>
                                </div>
                                <p className="text-xs text-white/50 max-w-lg mx-auto relative z-10">
                                    Meta Coast is an insurance brokerage. Not affiliated with the U.S. government or the federal Medicare program.
                                </p>
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg">
                            <h3 className="font-semibold text-slate-400 mb-2 text-xs uppercase tracking-wider">Important Note</h3>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                We do not offer every plan available in your area. Any information we provide is limited to the plans we represent. Please contact Medicare.gov or 1-800-MEDICARE to get information on all of your options.
                            </p>
                        </div>
                    </div>

                    {/* Sidebar Column - Sticky */}
                    <div className="lg:col-span-4 pl-0 lg:pl-8 hidden lg:block">
                        <div className="sticky top-24">
                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 ring-1 ring-black/5">
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-brand-navy mb-2">Request a Plan Review</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        We’ll confirm doctors + prescriptions, then compare plans available in your county.
                                    </p>
                                </div>

                                {/* What you'll need */}
                                <div className="grid grid-cols-3 gap-2 mb-6 border-y border-slate-100 py-4">
                                    <div className="text-center">
                                        <div className="w-8 h-8 mx-auto text-slate-400 flex items-center justify-center mb-1">
                                            <ClipboardList className="w-5 h-5" />
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Doctors</span>
                                    </div>
                                    <div className="text-center border-l border-slate-100">
                                        <div className="w-8 h-8 mx-auto text-slate-400 flex items-center justify-center mb-1">
                                            <Pill className="w-5 h-5" />
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Meds</span>
                                    </div>
                                    <div className="text-center border-l border-slate-100">
                                        <div className="w-8 h-8 mx-auto text-slate-400 flex items-center justify-center mb-1">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">ZIP Code</span>
                                    </div>
                                </div>

                                <p className="text-xs text-slate-500 mb-4 text-center leading-snug">
                                    We’ll check provider network and drug formularies where available.
                                </p>

                                <Link
                                    href="/contact"
                                    className="block w-full text-center bg-brand-navy text-white py-4 rounded-lg font-bold text-lg hover:bg-brand-navy/90 transition-all shadow-lg active:scale-[0.98] mb-4"
                                >
                                    Schedule a Medicare Review
                                </Link>

                                <p className="text-[10px] text-slate-400 text-center leading-normal px-2">
                                    By requesting a review, you agree Meta Coast may contact you by phone, email, or text.
                                </p>
                            </div>
                        </div>
                    </div>
                    {/* Mobile Sidebar Fallback (bottom of content) */}
                    <div className="lg:hidden col-span-1">
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 ring-1 ring-black/5">
                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-brand-navy mb-2">Request a Plan Review</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    We’ll confirm doctors + prescriptions, then compare plans available in your county.
                                </p>
                            </div>
                            <div className="grid grid-cols-3 gap-2 mb-6 border-y border-slate-100 py-4">
                                <div className="text-center">
                                    <div className="w-8 h-8 mx-auto text-slate-400 flex items-center justify-center mb-1">
                                        <ClipboardList className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Doctors</span>
                                </div>
                                <div className="text-center border-l border-slate-100">
                                    <div className="w-8 h-8 mx-auto text-slate-400 flex items-center justify-center mb-1">
                                        <Pill className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Meds</span>
                                </div>
                                <div className="text-center border-l border-slate-100">
                                    <div className="w-8 h-8 mx-auto text-slate-400 flex items-center justify-center mb-1">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">ZIP Code</span>
                                </div>
                            </div>
                            <Link
                                href="/contact"
                                className="block w-full text-center bg-brand-navy text-white py-4 rounded-lg font-bold text-lg hover:bg-brand-navy/90 transition-all shadow-lg active:scale-[0.98] mb-4"
                            >
                                Schedule a Medicare Review
                            </Link>
                            <p className="text-[10px] text-slate-400 text-center leading-normal px-2">
                                By requesting a review, you agree Meta Coast may contact you by phone, email, or text.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
}
