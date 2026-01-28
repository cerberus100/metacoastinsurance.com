import Link from "next/link";
import { Phone, ClipboardCheck, UserCheck, HeartHandshake } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = {
    title: "How It Works | Meta Coast Insurance",
    description: "Our simple 4-step process to finding the right Medicare coverage for your needs.",
};

export default function HowItWorks() {
    return (
        <div className="min-h-screen bg-white">
            <PageHeader
                title="How It Works"
                description="We simplify the complex world of Medicare into a clear, guided process."
                className="text-center"
            />


            <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 md:before:ml-[50%] before:-translate-x-px md:before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">

                    {/* Step 1 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-navy text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:static">
                            <span className="font-bold">1</span>
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow ml-auto md:ml-0">
                            <div className="flex items-center gap-3 mb-3">
                                <Phone className="h-6 w-6 text-brand-navy" />
                                <h3 className="text-xl font-bold text-brand-navy">Connect</h3>
                            </div>
                            <p className="text-gray-600">
                                Reach out to us via phone or our secure online form. You&apos;ll be connected with a licensed insurance agent who specializes in Medicare.
                            </p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-navy text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:static">
                            <span className="font-bold">2</span>
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow ml-auto md:ml-0">
                            <div className="flex items-center gap-3 mb-3">
                                <ClipboardCheck className="h-6 w-6 text-brand-navy" />
                                <h3 className="text-xl font-bold text-brand-navy">Assess</h3>
                            </div>
                            <p className="text-gray-600">
                                We review your current health needs, prescriptions, and budget. We respect your privacy and only ask what is necessary to find the right fit.
                            </p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-navy text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:static">
                            <span className="font-bold">3</span>
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow ml-auto md:ml-0">
                            <div className="flex items-center gap-3 mb-3">
                                <UserCheck className="h-6 w-6 text-brand-navy" />
                                <h3 className="text-xl font-bold text-brand-navy">Compare</h3>
                            </div>
                            <p className="text-gray-600">
                                Your agent presents clear options from top carriers in your area. We explain the benefits, costs, and limitations of each plan without bias.
                            </p>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-brand-navy text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:static">
                            <span className="font-bold">4</span>
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow ml-auto md:ml-0">
                            <div className="flex items-center gap-3 mb-3">
                                <HeartHandshake className="h-6 w-6 text-brand-navy" />
                                <h3 className="text-xl font-bold text-brand-navy">Enroll</h3>
                            </div>
                            <p className="text-gray-600">
                                Once you&apos;re confident in your choice, we facilitate the enrollment process. But our support doesn&apos;t end there—we&apos;re here year-round for questions.
                            </p>
                        </div>
                    </div>

                </div>

                <div className="mt-20 text-center">
                    <Link
                        href="/contact"
                        className="inline-flex h-12 items-center justify-center rounded-md bg-brand-navy text-white px-8 text-lg font-medium shadow hover:bg-brand-navy/90"
                    >
                        Start Your Assessment
                    </Link>
                </div>
            </div>
        </div>
    );
}
