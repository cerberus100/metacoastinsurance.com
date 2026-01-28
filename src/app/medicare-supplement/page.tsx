import Link from "next/link";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = {
    title: "Medicare Supplement (Medigap) | Meta Coast Insurance",
    description: "Learn how Medicare Supplement insurance can help pay for out-of-pocket costs not covered by Original Medicare.",
};

export default function MedicareSupplement() {
    return (
        <div className="min-h-screen bg-white">
            <PageHeader
                title="Medicare Supplement (Medigap)"
                description="Medigap policies are sold by private companies and can help pay some of the health care costs that Original Medicare doesn't cover, like copayments, coinsurance, and deductibles."
            />

            <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-2xl font-bold text-brand-navy mb-4">How It Works</h2>
                            <p className="text-gray-600 mb-4">
                                Medicare Supplement Insurance helps fill &quot;gaps&quot; in Original Medicare and is sold by private companies. Original Medicare pays for much, but not all, of the cost for covered health care services and supplies. A Medigap policy can help pay some of the remaining health care costs.
                            </p>
                            <p className="text-gray-600 mb-4">
                                Some Medigap policies also cover services that Original Medicare doesn&apos;t cover, like medical care when you travel outside the U.S.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-navy mb-4">Key Benefits</h2>
                            <ul className="space-y-3">
                                {[
                                    "Freedom to choose your doctors and hospitals (who accept Medicare)",
                                    "No referral needed to see a specialist",
                                    "Predictable out-of-pocket costs",
                                    "Guaranteed renewable as long as you pay premiums"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-brand-navy mt-1 shrink-0" />
                                        <span className="text-gray-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className="bg-blue-50/50 p-6 rounded-lg border border-blue-100">
                            <h2 className="text-xl font-bold text-brand-navy mb-2">Standardized Plans</h2>
                            <p className="text-gray-600">
                                Medigap plans are standardized and identified by letters (A, B, C, D, F, G, K, L, M, and N). Each plan letter offers the same basic benefits, no matter which insurance company sells it. Price is the only difference between policies with the same letter sold by different companies.
                            </p>
                        </section>
                    </div>

                    <div className="md:col-span-1">
                        <div className="sticky top-24 bg-gray-50 p-6 rounded-lg border border-gray-100">
                            <h3 className="text-xl font-bold text-brand-navy mb-4">Find the Right Letter</h3>
                            <p className="text-gray-600 mb-6">
                                Choosing between Plan G, Plan N, or others depends on your budget and medical needs.
                            </p>
                            <Link
                                href="/contact"
                                className="block w-full text-center bg-brand-navy text-white py-3 rounded-md font-medium hover:bg-brand-navy/90 transition-colors"
                            >
                                Compare Rates
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
