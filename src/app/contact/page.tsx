import { PermissionToContact } from "@/components/ui/PermissionToContact";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = {
    title: "Contact Us | Meta Coast Insurance",
    description: "Speak with a licensed Medicare agent at Meta Coast. We provide clarity and care for your insurance needs.",
};

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Header/Title */}
            <PageHeader
                title="Contact Us"
                description="We are here to help you understand your Medicare options. Reach out to speak with a licensed agent."
            />

            <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info Side */}
                    <div>
                        <h2 className="text-2xl font-bold text-brand-navy mb-6">Get in Touch</h2>
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-accent/30 rounded-full text-brand-navy">
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Phone</h3>
                                    <p className="text-gray-600 mb-1">Speak with a Licensed Sales Agent</p>
                                    <a href="tel:555-555-5555" className="text-xl font-bold text-brand-navy hover:underline">555-555-5555</a>
                                    <p className="text-xs text-gray-500 mt-1">Calls may be recorded for quality and compliance.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-accent/30 rounded-full text-brand-navy">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Email</h3>
                                    <a href="mailto:support@metacoast.com" className="text-brand-navy hover:underline">support@metacoast.com</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-accent/30 rounded-full text-brand-navy">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Office</h3>
                                    <address className="not-italic text-gray-600">
                                        [INSERT OFFICE ADDRESS]<br />
                                        [CITY, STATE ZIP]
                                    </address>
                                    <p className="text-sm text-gray-500 mt-2">Hours: [INSERT HOURS]</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-6 bg-blue-50/50 rounded-lg border border-blue-100">
                            <h3 className="font-semibold text-brand-navy mb-2">Our Promise</h3>
                            <p className="text-sm text-gray-600">
                                We never sell your data. We only contact you if you explicitly request it. Your trust is our foundation.
                            </p>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-brand-navy mb-6">Request a Consultation</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                    <input type="text" id="firstName" className="w-full rounded-md border-gray-300 shadow-sm focus:border-brand-navy focus:ring-brand-navy" required />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                    <input type="text" id="lastName" className="w-full rounded-md border-gray-300 shadow-sm focus:border-brand-navy focus:ring-brand-navy" required />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" id="email" className="w-full rounded-md border-gray-300 shadow-sm focus:border-brand-navy focus:ring-brand-navy" required />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                    <input type="tel" id="phone" className="w-full rounded-md border-gray-300 shadow-sm focus:border-brand-navy focus:ring-brand-navy" required />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">I am interested in (Optional)</label>
                                <select className="w-full rounded-md border-gray-300 shadow-sm focus:border-brand-navy focus:ring-brand-navy">
                                    <option value="">Select an option...</option>
                                    <option value="MA">Medicare Advantage</option>
                                    <option value="Medigap">Medicare Supplement</option>
                                    <option value="PDP">Prescription Drug Plan</option>
                                    <option value="General">General Questions</option>
                                </select>
                            </div>

                            <div className="pt-2">
                                <PermissionToContact />
                            </div>

                            <button type="submit" className="w-full bg-brand-navy text-white py-3 px-4 rounded-md font-medium hover:bg-brand-navy/90 transition-colors shadow">
                                Submit Request
                            </button>

                            <p className="text-xs text-center text-gray-500">
                                We respect your privacy. No sensitive health or payment information is collected here.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
