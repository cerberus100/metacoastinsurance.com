import Link from "next/link";
import Image from "next/image";
import { FooterSection } from "@/types";

const FOOTER_LINKS: FooterSection[] = [
    {
        title: "Products",
        links: [
            { label: "Medicare Advantage", href: "/medicare-advantage" },
            { label: "Medicare Supplement", href: "/medicare-supplement" },
            { label: "Prescription Drug Plans", href: "/part-d" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About Us", href: "/about" },
            { label: "Our Agent", href: "/about" }, // Assuming about page covers this for now
            { label: "Careers", href: "/become-an-agent" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "How It Works", href: "/how-it-works" },
            { label: "FAQ", href: "/faq" },
            { label: "Contact", href: "/contact" },
        ],
    },
];

export function Footer() {
    return (
        <footer className="bg-brand-navy text-brand-silver border-t border-brand-silver/10 pt-16 pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-3">
                            <Image
                                src="/assets/mci_circle_transparent_64.png"
                                alt="Meta Coast Insurance"
                                width={56}
                                height={56}
                                className="h-12 w-12 object-contain"
                            />
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-white tracking-tight">Meta Coast</span>
                                <span className="text-xs font-semibold text-brand-silver tracking-wider">INSURANCE</span>
                            </div>
                        </Link>
                        <p className="text-sm leading-relaxed max-w-xs text-brand-silver/80 pt-2">
                            Helping you navigate your Medicare options with clarity and confidence.
                        </p>
                    </div>

                    {/* Links Columns */}
                    {FOOTER_LINKS.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold text-white mb-4">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="text-sm hover:text-white transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Disclaimer / Compliance */}
                <div className="border-t border-white/10 pt-8 space-y-4 text-xs text-brand-silver/60">
                    <p>
                        Meta Coast is an insurance brokerage. We are not affiliated with the U.S. government or the federal Medicare program.
                    </p>
                    <p>
                        We do not offer every plan available in your area. Any information we provide is limited to the plans we represent. Please contact Medicare.gov or 1-800-MEDICARE to get information on all of your options.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4">
                        <p>&copy; {new Date().getFullYear()} Meta Coast Insurance. All rights reserved.</p>
                        <div className="flex gap-6">
                            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
