import Link from "next/link";
import { NavItem } from "@/types";
import { Brand } from "@/components/ui/Brand";

const NAV_ITEMS: NavItem[] = [
    { label: "Medicare Advantage", href: "/medicare-advantage" },
    { label: "Medicare Supplement", href: "/medicare-supplement" },
    { label: "Part D", href: "/part-d" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "About", href: "/about" },
    { label: "Become an Agent", href: "/become-an-agent" },
];

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-brand-navy backdrop-blur supports-[backdrop-filter]:bg-brand-navy/90">
            <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
                <Brand />

                {/* Desktop Navigation */}
                <nav className="hidden md:flex gap-8 items-center">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-brand-silver hover:text-white transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="hidden lg:inline-flex bg-brand-silver text-brand-navy hover:bg-white px-5 py-2.5 rounded font-bold text-sm transition-colors"
                    >
                        Contact Us
                    </Link>
                </nav>

                {/* Mobile Menu Placeholder (can be implemented later) */}
                <button className="md:hidden text-brand-silver">
                    <span className="sr-only">Open menu</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-8 h-8"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                        />
                    </svg>
                </button>
            </div>
        </header>
    );
}
