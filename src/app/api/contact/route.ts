import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            firstName,
            lastName,
            email,
            phone,
            interest,
            consentContact,
            consentNoObligation
        } = body;

        // Server-side validation
        if (!consentContact || !consentNoObligation) {
            return NextResponse.json(
                { error: "Consent required" },
                { status: 400 }
            );
        }

        // Mock Database/CRM Entry
        const leadData = {
            firstName,
            lastName,
            email,
            phone,
            interest,
            consent: {
                agreedToContact: consentContact,
                agreedToNoObligation: consentNoObligation,
                timestamp: new Date().toISOString(),
                sourceIp: request.headers.get("x-forwarded-for") || "unknown",
                userAgent: request.headers.get("user-agent") || "unknown",
                consentText: "I agree to be contacted by Meta Coast by phone, email, and/or text message..."
            }
        };

        console.log("Lead captured:", leadData);

        // TODO: Send to CRM (Salesforce, HubSpot, etc.)
        // await sendToCRM(leadData);

        return NextResponse.json({ success: true, message: "Request received" });

    } catch (error) {
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
