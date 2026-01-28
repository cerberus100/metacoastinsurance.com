import type { Metadata } from "next";
import Image from "next/image";
import {
    Check,
    ChevronDown,
    FileText,
    Users,
    Phone,
    ShieldCheck,
    Briefcase,
    Clock
} from "lucide-react";
import { AgentApplicationForm } from "@/components/forms/AgentApplicationForm";

export const metadata: Metadata = {
    title: "Become an Agent | Meta Coast",
    description: "Build a practice with real support. Join Meta Coast for contracting help, clear processes, and year-round client service support.",
};

export default function BecomeAnAgentPage() {
    return (
        <main className="min-h-screen bg-white text-slate-900">
            {/* Hero Section */}
            <section className="relative bg-brand-navy min-h-[600px] flex items-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/assets/agent-hero-bg.png"
                        alt="Background"
                        fill
                        className="object-cover opacity-30 mix-blend-overlay"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/40" />
                </div>

                <div className="container max-w-6xl mx-auto px-4 md:px-6 relative z-10 py-20">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                            Join the Meta Coast Team
                        </h1>
                        <p className="text-xl md:text-2xl text-brand-silver max-w-2xl mb-8 leading-relaxed">
                            Training, contracting support, and a clear process—so you can focus on clients.
                        </p>
                        <div className="inline-flex flex-col sm:flex-row gap-4 mb-10">
                            <a
                                href="#apply"
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-brand-navy bg-white rounded-lg hover:bg-brand-silver transition-all shadow-lg transform hover:-translate-y-0.5"
                            >
                                Apply Now
                            </a>
                        </div>
                        <p className="text-sm text-white/40 font-medium">
                            Independent agents welcome. Contracting model varies by state and carrier.
                        </p>
                    </div>
                </div>
            </section>

            {/* Core Value Props */}
            <section className="py-20 bg-white">
                <div className="container max-w-6xl mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="group p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:border-brand-navy/20 hover:shadow-lg transition-all">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <FileText className="w-6 h-6 text-brand-navy" />
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3">Contracting & Onboarding</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Help with appointments, certifications, and getting set up correctly so you're ready to sell.
                            </p>
                        </div>
                        <div className="group p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:border-brand-navy/20 hover:shadow-lg transition-all">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Briefcase className="w-6 h-6 text-brand-navy" />
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3">Process & Tools</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Scripts, documentation standards, and repeatable workflows built for compliance and efficiency.
                            </p>
                        </div>
                        <div className="group p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:border-brand-navy/20 hover:shadow-lg transition-all">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Users className="w-6 h-6 text-brand-navy" />
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3">Ongoing Support</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Case help for enrollments, changes, and service needs—so your clients stay supported year-round.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We're Looking For (Operational) */}
            <section className="py-20 border-t border-slate-100">
                <div className="container max-w-6xl mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-brand-navy mb-6">Who We’re Looking For</h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                We partner with agents who view insurance as a profession, not just a sales gig. Success here requires attention to detail and care.
                            </p>
                        </div>
                        <div className="bg-brand-navy text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                            <ul className="space-y-6 relative z-10">
                                {[
                                    "Active health license or willingness to obtain (state-dependent)",
                                    "Comfortable reviewing doctors, prescriptions, and budget on calls",
                                    "Strong documentation habits and compliant communication",
                                    "Follow-through on service after enrollment",
                                    "Professional phone presence and timely response"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <Check className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                                        <span className="text-lg font-medium leading-snug">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-slate-50">
                <div className="container max-w-6xl mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-brand-navy mb-4">How it works</h2>
                        <p className="text-slate-600">A clear path from application to active selling.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-[24px] left-[12%] right-[12%] h-0.5 bg-slate-200 z-0"></div>

                        {[
                            { title: "Apply", desc: "Submit your basic details below." },
                            { title: "Fit Call", desc: "A brief chat to align on goals." },
                            { title: "Contracting", desc: "Complete checklists & certifications." },
                            { title: "Go Live", desc: "Start helping clients with support." }
                        ].map((step, i) => (
                            <div key={i} className="relative z-10 text-center">
                                <div className="w-12 h-12 bg-white border-2 border-brand-navy text-brand-navy rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 shadow-sm">
                                    {i + 1}
                                </div>
                                <h3 className="font-bold text-brand-navy mb-2">{step.title}</h3>
                                <p className="text-sm text-slate-500 max-w-[150px] mx-auto">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Form */}
            <section id="apply" className="py-20 bg-white">
                <div className="container max-w-4xl mx-auto px-4 md:px-6">
                    <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-xl border border-slate-100">
                        <h2 className="text-3xl font-bold text-center text-brand-navy mb-2">Apply to Join Meta Coast</h2>
                        <p className="text-center text-slate-500 mb-10">Tell us a bit about yourself.</p>

                        <AgentApplicationForm />
                    </div>
                </div>
            </section>

            {/* Agent FAQs */}
            <section className="py-20 bg-slate-50 border-t border-slate-200">
                <div className="container max-w-4xl mx-auto px-4 md:px-6">
                    <h2 className="text-3xl font-bold text-center text-brand-navy mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {[
                            {
                                q: "What states do you operate in?",
                                a: "We operate in key markets across the country. During the fit call, we’ll discuss your specific location and our carrier footprint in your area."
                            },
                            {
                                q: "Is this a W2 or 1099 role?",
                                a: "This is an independent contractor (1099) role. You own your business and schedule, and we provide the support structure."
                            },
                            {
                                q: "Which Medicare products do you focus on?",
                                a: "We focus primarily on Medicare Advantage (MAPD), Prescription Drug Plans (PDP), and Medicare Supplement (Med Supp) plans."
                            },
                            {
                                q: "What’s the onboarding timeline?",
                                a: "Typically, contracting and certification take 2–3 weeks, depending on carrier processing times and how quickly you complete the required training."
                            }
                        ].map((item, i) => (
                            <details key={i} className="group bg-white rounded-lg border border-slate-200 open:ring-1 open:ring-brand-navy/10 transition-all">
                                <summary className="flex items-center justify-between cursor-pointer list-none p-6 font-bold text-brand-navy select-none">
                                    {item.q}
                                    <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                                </summary>
                                <p className="text-slate-600 leading-relaxed px-6 pb-6 pt-0">
                                    {item.a}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer Disclaimer */}
            <footer className="py-12 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-xs text-slate-400 max-w-2xl mx-auto">
                        Meta Coast is an insurance brokerage. Not affiliated with the U.S. government or the federal Medicare program. <br />
                        Contracting subject to carrier approval and background check.
                    </p>
                </div>
            </footer>
        </main>
    );
}
