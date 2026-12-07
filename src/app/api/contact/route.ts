import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { escapeHtml } from "@/lib/brief";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, restaurant, phone, city, message } = body;

        // Validation
        if (!name || !restaurant || !phone || !city || !message) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const apiKey = process.env.RESEND_API_KEY;
        const recipient = process.env.NOTIFICATION_EMAIL?.trim();
        if (!apiKey || !recipient) {
            return NextResponse.json({ error: "Contact delivery is unavailable." }, { status: 503 });
        }

        const resend = new Resend(apiKey);

        // Send email notification using Resend
        const { data, error } = await resend.emails.send({
            from: "KOTA Contact Form <onboarding@resend.dev>",
            to: recipient,
            subject: `New Demo Request from ${String(restaurant).slice(0, 120)}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #000;">New Demo Request</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(String(name))}</p>
            <p><strong>Restaurant:</strong> ${escapeHtml(String(restaurant))}</p>
            <p><strong>Phone:</strong> ${escapeHtml(String(phone))}</p>
            <p><strong>City:</strong> ${escapeHtml(String(city))}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${escapeHtml(String(message))}</p>
          </div>
          <p style="color: #666; font-size: 12px;">This email was sent from the KOTA contact form.</p>
        </div>
      `,
        });

        if (error) {
            console.error("Resend API error:", error);
            return NextResponse.json(
                { error: error.message || "Failed to send email via Resend" },
                { status: 400 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Email sent successfully",
            id: data?.id
        });

    } catch (error) {
        console.error("Error processing contact form:", error);
        return NextResponse.json(
            { error: "Failed to send message. Please try again later." },
            { status: 500 }
        );
    }
}
