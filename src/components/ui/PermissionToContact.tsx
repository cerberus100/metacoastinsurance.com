"use client";

export function PermissionToContact() {
    return (
        <div className="space-y-4 text-sm text-gray-600 bg-gray-50 p-4 rounded-md border border-gray-100">
            <div className="flex items-start space-x-3">
                <input
                    id="consent-contact"
                    type="checkbox"
                    required
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-brand-navy focus:ring-brand-navy"
                />
                <label htmlFor="consent-contact" className="leading-tight">
                    I agree to be contacted by Meta Coast by phone, email, and/or text message
                    regarding Medicare plan options. I understand this is a solicitation for insurance.
                </label>
            </div>

            <div className="flex items-start space-x-3">
                <input
                    id="consent-no-obligation"
                    type="checkbox"
                    required
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-brand-navy focus:ring-brand-navy"
                />
                <label htmlFor="consent-no-obligation" className="leading-tight">
                    I understand my consent is not a condition of enrollment and that I can revoke this consent at any time.
                </label>
            </div>

            <p className="text-xs text-gray-500 mt-2">
                [TCPA/telemarketing consent language placeholder]: By submitting this form, you agree to receive automated marketing calls and texts from us at the phone number provided. Standard rates may apply.
            </p>
        </div>
    );
}
