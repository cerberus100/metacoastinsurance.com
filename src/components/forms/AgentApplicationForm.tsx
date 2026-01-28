"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Check, X, Search } from "lucide-react";

const US_STATES = [
    { code: "AL", name: "Alabama" }, { code: "AK", name: "Alaska" }, { code: "AZ", name: "Arizona" }, { code: "AR", name: "Arkansas" },
    { code: "CA", name: "California" }, { code: "CO", name: "Colorado" }, { code: "CT", name: "Connecticut" }, { code: "DE", name: "Delaware" },
    { code: "DC", name: "District of Columbia" }, { code: "FL", name: "Florida" }, { code: "GA", name: "Georgia" }, { code: "HI", name: "Hawaii" },
    { code: "ID", name: "Idaho" }, { code: "IL", name: "Illinois" }, { code: "IN", name: "Indiana" }, { code: "IA", name: "Iowa" },
    { code: "KS", name: "Kansas" }, { code: "KY", name: "Kentucky" }, { code: "LA", name: "Louisiana" }, { code: "ME", name: "Maine" },
    { code: "MD", name: "Maryland" }, { code: "MA", name: "Massachusetts" }, { code: "MI", name: "Michigan" }, { code: "MN", name: "Minnesota" },
    { code: "MS", name: "Mississippi" }, { code: "MO", name: "Missouri" }, { code: "MT", name: "Montana" }, { code: "NE", name: "Nebraska" },
    { code: "NV", name: "Nevada" }, { code: "NH", name: "New Hampshire" }, { code: "NJ", name: "New Jersey" }, { code: "NM", name: "New Mexico" },
    { code: "NY", name: "New York" }, { code: "NC", name: "North Carolina" }, { code: "ND", name: "North Dakota" }, { code: "OH", name: "Ohio" },
    { code: "OK", name: "Oklahoma" }, { code: "OR", name: "Oregon" }, { code: "PA", name: "Pennsylvania" }, { code: "RI", name: "Rhode Island" },
    { code: "SC", name: "South Carolina" }, { code: "SD", name: "South Dakota" }, { code: "TN", name: "Tennessee" }, { code: "TX", name: "Texas" },
    { code: "UT", name: "Utah" }, { code: "VT", name: "Vermont" }, { code: "VA", name: "Virginia" }, { code: "WA", name: "Washington" },
    { code: "WV", name: "West Virginia" }, { code: "WI", name: "Wisconsin" }, { code: "WY", name: "Wyoming" }
];

export function AgentApplicationForm() {
    // Field State
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        npn: "",
        residentLicenseState: "",
        yearsOfExperience: "new",
        preferredContactMethod: "email",
    });

    const [selectedStates, setSelectedStates] = useState<string[]>([]);

    // UI State
    const [isStateDropdownOpen, setIsStateDropdownOpen] = useState(false);
    const [stateSearch, setStateSearch] = useState("");
    const [hasBeenTouched, setHasBeenTouched] = useState(false);
    const [consentChecked, setConsentChecked] = useState(false);

    const stateDropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (stateDropdownRef.current && !stateDropdownRef.current.contains(event.target as Node)) {
                setIsStateDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const toggleState = (code: string) => {
        setSelectedStates(prev =>
            prev.includes(code)
                ? prev.filter(s => s !== code)
                : [...prev, code]
        );
    };

    const removeState = (code: string) => {
        setSelectedStates(prev => prev.filter(s => s !== code));
    };

    // Derived State: Filtered States
    const filteredStates = useMemo(() => {
        if (!stateSearch) return US_STATES;
        const lowerSearch = stateSearch.toLowerCase();
        return US_STATES.filter(s =>
            s.name.toLowerCase().includes(lowerSearch) ||
            s.code.toLowerCase().includes(lowerSearch)
        );
    }, [stateSearch]);

    // Validation Logic
    const isNpnValid = (npn: string) => /^\d{7,10}$/.test(npn);

    const isValid = useMemo(() => {
        if (!consentChecked) return false;

        if (!formData.residentLicenseState) return false;
        if (!formData.name || !formData.email || !formData.phone) return false;
        if (!isNpnValid(formData.npn)) return false;

        return true;
    }, [formData, consentChecked]);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setHasBeenTouched(true);

        if (!isValid) return;

        const payload = {
            applicantType: "agent",
            contact: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
            },
            residentLicenseState: formData.residentLicenseState,
            statesLicensedIn: selectedStates,
            yearsOfExperience: formData.yearsOfExperience,
            preferredContactMethod: formData.preferredContactMethod,
            npn: formData.npn,
        };

        console.log("Form Submission Payload:", JSON.stringify(payload, null, 2));
        alert("Application submitted! Check console for payload.");
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-500">

            {/* Contact Information */}
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-brand-navy mb-2">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition bg-slate-50 focus:bg-white"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-brand-navy mb-2">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition bg-slate-50 focus:bg-white"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-brand-navy mb-2">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition bg-slate-50 focus:bg-white"
                        />
                    </div>
                    <div>
                        <label htmlFor="preferredContactMethod" className="block text-sm font-semibold text-brand-navy mb-2">Preferred Contact Method</label>
                        <div className="relative">
                            <select
                                id="preferredContactMethod"
                                name="preferredContactMethod"
                                value={formData.preferredContactMethod}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition bg-slate-50 focus:bg-white appearance-none"
                            >
                                <option value="email">Email</option>
                                <option value="phone">Phone Call</option>
                                <option value="text">Text Message</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Licensing & NPN */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Resident License State */}
                <div>
                    <label htmlFor="residentLicenseState" className="block text-sm font-semibold text-brand-navy mb-2">Resident License State</label>
                    <div className="relative">
                        <select
                            id="residentLicenseState"
                            name="residentLicenseState"
                            value={formData.residentLicenseState}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition bg-slate-50 focus:bg-white appearance-none cursor-pointer"
                        >
                            <option value="" disabled>Select a state...</option>
                            {US_STATES.map(s => (
                                <option key={s.code} value={s.code}>{s.name} ({s.code})</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
                    </div>
                </div>

                {/* States Licensed In (Multi-Select) */}
                <div ref={stateDropdownRef} className="relative">
                    <label className="block text-sm font-semibold text-brand-navy mb-2">States Licensed In</label>

                    <div
                        className="w-full min-h-[50px] px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 focus-within:ring-2 focus-within:ring-brand-navy focus-within:bg-white transition cursor-pointer"
                        onClick={() => setIsStateDropdownOpen(true)}
                    >
                        <div className="flex flex-wrap gap-2">
                            {selectedStates.length === 0 && (
                                <span className="text-slate-400 py-1.5 px-1">Select multiple states...</span>
                            )}
                            {selectedStates.map(code => (
                                <span key={code} className="inline-flex items-center gap-1 bg-brand-navy text-white text-xs font-bold px-2 py-1 rounded-md mb-0.5 mt-0.5">
                                    {code}
                                    <button
                                        type="button"
                                        className="hover:text-red-200"
                                        onClick={(e) => { e.stopPropagation(); removeState(code); }}
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Dropdown Menu */}
                    {isStateDropdownOpen && (
                        <div className="absolute z-50 w-full mt-2 bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                            {/* Search */}
                            <div className="p-2 border-b border-slate-100 sticky top-0 bg-white">
                                <div className="relative">
                                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search states..."
                                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm outline-none focus:ring-1 focus:ring-brand-navy"
                                        value={stateSearch}
                                        onChange={(e) => setStateSearch(e.target.value)}
                                        autoFocus
                                    />
                                </div>
                            </div>

                            {/* List */}
                            <div className="max-h-60 overflow-y-auto p-1">
                                {filteredStates.length === 0 ? (
                                    <p className="p-3 text-sm text-slate-400 text-center">No states found.</p>
                                ) : (
                                    <div className="grid grid-cols-1 sm:grid-cols-2">
                                        {filteredStates.map((state) => (
                                            <button
                                                key={state.code}
                                                type="button"
                                                onClick={() => toggleState(state.code)}
                                                className={`px-3 py-2 text-sm text-left flex items-center justify-between hover:bg-slate-50 rounded-md transition-colors ${selectedStates.includes(state.code) ? "text-brand-navy font-bold bg-slate-50/50" : "text-slate-600"
                                                    }`}
                                            >
                                                <span>{state.name}</span>
                                                {selectedStates.includes(state.code) && <Check className="w-4 h-4 text-brand-navy" />}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* NPN */}
                <div>
                    <label htmlFor="npn" className="block text-sm font-semibold text-brand-navy mb-2">National Producer Number (NPN)</label>
                    <input
                        type="text"
                        id="npn"
                        name="npn"
                        value={formData.npn}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 outline-none transition bg-slate-50 focus:bg-white ${formData.npn && !isNpnValid(formData.npn)
                                ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                                : "border-slate-200 focus:border-brand-navy focus:ring-brand-navy"
                            }`}
                        placeholder="Numeric (7-10 digits)"
                    />
                    {formData.npn && !isNpnValid(formData.npn) && (
                        <p className="text-red-500 text-xs mt-1">Must be 7-10 digits.</p>
                    )}
                </div>

                {/* Years of Experience */}
                <div>
                    <label htmlFor="experience" className="block text-sm font-semibold text-brand-navy mb-2">Years of Experience</label>
                    <div className="relative">
                        <select
                            id="experience"
                            name="experience"
                            value={formData.yearsOfExperience}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition bg-slate-50 focus:bg-white appearance-none"
                        >
                            <option value="new">New / Unlicensed</option>
                            <option value="1-2">1-2 Years</option>
                            <option value="3-5">3-5 Years</option>
                            <option value="5+">5+ Years</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* Consent */}
            <div className="pt-2">
                <div className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${hasBeenTouched && !consentChecked ? "bg-red-50 border-red-200" : "bg-slate-50 border-slate-100"
                    }`}>
                    <input
                        type="checkbox"
                        id="consent"
                        name="consent"
                        checked={consentChecked}
                        onChange={(e) => setConsentChecked(e.target.checked)}
                        className="mt-1 h-5 w-5 text-brand-navy border-slate-300 rounded focus:ring-brand-navy shrink-0 cursor-pointer"
                    />
                    <label htmlFor="consent" className="text-xs text-slate-500 leading-snug cursor-pointer select-none">
                        I authorize Meta Coast to contact me at the phone number and email provided regarding this application and agent opportunities. I understand that my consent is not a condition of employment or contracting.
                    </label>
                </div>
            </div>

            {/* Submit */}
            <div className="pt-2 text-center">
                <button
                    type="submit"
                    disabled={!isValid && hasBeenTouched}
                    className={`w-full md:w-auto font-bold py-4 px-12 rounded-lg transition-all transform shadow-lg text-lg ${isValid
                            ? "bg-brand-navy text-white hover:bg-brand-navy/90 active:scale-[0.98]"
                            : "bg-slate-200 text-slate-400 cursor-not-allowed"
                        }`}
                >
                    Submit Application
                </button>
            </div>
        </form>
    );
}
