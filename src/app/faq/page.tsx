import Link from "next/link";

export const metadata = {
    title: "FAQ | Meta Coast Insurance",
    description: "Answers to common questions about Medicare enrollment, Meta Coast services, and plan options.",
};

const faqs = [
    {
        question: "Do I have to pay Meta Coast for your services?",
        answer: "No. Our services are 100% free to you. If you choose to enroll in a plan through us, the insurance carrier pays us a commission. This compensation does not affect your premium."
    },
    {
        question: "Are you part of the government?",
        answer: "No. Meta Coast is an independent insurance brokerage. We are not affiliated with the U.S. government or the federal Medicare program."
    },
    {
        question: "Can I switch plans at any time?",
        answer: "Generally, no. You can usually only switch plans during specific enrollment periods (like the Annual Election Period, Oct 15 - Dec 7) or if you qualify for a Special Enrollment Period (e.g., if you move). Contact us to check your eligibility."
    },
    {
        question: "Do you offer every plan in my area?",
        answer: "We represent a wide range of carriers, but we may not offer every plan available in your area. For a complete list of all your options, please visit Medicare.gov or call 1-800-MEDICARE."
    }
];

export default function FAQ() {
    return (
        <div className="min-h-screen bg-white">
            <div className="bg-gray-50 py-12 md:py-20 border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold text-brand-navy mb-6">Frequently Asked Questions</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Common questions about Medicare and working with a broker.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6 py-12 md:py-20 max-w-3xl">
                <div className="space-y-8">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                            <h3 className="text-xl font-bold text-brand-navy mb-3">{faq.question}</h3>
                            <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-brand-accent/20 p-8 rounded-lg text-center">
                    <h3 className="text-xl font-bold text-brand-navy mb-3">Check your enrollment eligibility</h3>
                    <p className="text-gray-600 mb-6">
                        Unsure if you qualify to change plans right now? We can check for Special Enrollment Periods.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex h-10 items-center justify-center rounded-md bg-brand-navy text-white px-6 font-medium shadow hover:bg-brand-navy/90"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
}
