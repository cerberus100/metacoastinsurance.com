import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = {
    title: "Prescription Drug Plans (Part D) | Meta Coast Insurance",
    description: "Understand Medicare Part D prescription drug coverage and how to avoid late enrollment penalties.",
};

export default function PartD() {
    return (
        <div className="min-h-screen bg-white">
            <PageHeader
                title="Prescription Drug Plans (Part D)"
                description="Medicare Part D adds prescription drug coverage to Original Medicare, some Medicare Cost Plans, some Medicare Private-Fee-for-Service Plans, and Medicare Medical Savings Account Plans."
            />

            <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-2xl font-bold text-brand-navy mb-4">Why Part D Matters</h2>
                            <p className="text-gray-600 mb-4">
                                Health costs for prescription drugs can be significant. Part D plans are offered by insurance companies and other private companies approved by Medicare. These plans can help lower your prescription drug costs and protect against higher costs in the future.
                            </p>
                        </section>

                        <section className="bg-red-50 p-6 rounded-lg border border-red-100">
                            <div className="flex gap-4">
                                <AlertCircle className="h-6 w-6 text-red-700 shrink-0" />
                                <div>
                                    <h3 className="font-bold text-red-900 mb-2">The Late Enrollment Penalty</h3>
                                    <p className="text-sm text-red-800">
                                        If you don&apos;t join a Medicare drug plan when you&apos;re first eligible, and you don&apos;t have other creditable prescription drug coverage, or you don&apos;t get Extra Help, you&apos;ll likely pay a late enrollment penalty. This penalty is added to your Part D premium for as long as you have the coverage.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-navy mb-4">Coverage Stages</h2>
                            <p className="text-gray-600 mb-4">
                                Part D plans typically have four coverage stages: Deductible, Initial Coverage, Coverage Gap (Donut Hole), and Catastrophic Coverage. Costs can vary significantly depending on which stage you are in.
                            </p>
                        </section>
                    </div>

                    <div className="md:col-span-1">
                        <div className="sticky top-24 bg-gray-50 p-6 rounded-lg border border-gray-100">
                            <h3 className="text-xl font-bold text-brand-navy mb-4">Review Your Meds</h3>
                            <p className="text-gray-600 mb-6">
                                Plans cover different drugs at different costs. We can check your specific medication list against plan formularies.
                            </p>
                            <Link
                                href="/contact"
                                className="block w-full text-center bg-brand-navy text-white py-3 rounded-md font-medium hover:bg-brand-navy/90 transition-colors"
                            >
                                Check My Prescriptions
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
