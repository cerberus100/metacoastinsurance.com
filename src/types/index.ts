export interface NavItem {
    label: string;
    href: string;
    subItems?: NavItem[];
}

export interface FooterSection {
    title: string;
    links: NavItem[];
}

export interface SiteConfig {
    name: string;
    description: string;
    navItems: NavItem[];
}

export interface ConsentData {
    agreedToContact: boolean;
    agreedToNoObligation: boolean;
    timestamp: string;
    sourceIp?: string;
    userAgent?: string;
}
