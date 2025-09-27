import { isValidEmail, sanitizeInput } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const createTransporter = () => {
    return nodemailer.createTransport({
        host: 'smtp.ionos.fr',
        port: 465,
        secure: true,
        auth: {
            user: process.env.IONOS_EMAIL,
            pass: process.env.IONOS_EMAIL_PASSWORD,
        },
    });
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, subject, message } = body;

        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            );
        }

        const sanitizedName = sanitizeInput(name);
        const sanitizedEmail = sanitizeInput(email);
        const sanitizedSubject = sanitizeInput(subject);
        const sanitizedMessage = sanitizeInput(message);

        if (sanitizedName.length < 2) {
            return NextResponse.json(
                { error: 'Name must be at least 2 characters long' },
                { status: 400 }
            );
        }

        if (!isValidEmail(sanitizedEmail)) {
            return NextResponse.json(
                { error: 'Please provide a valid email address' },
                { status: 400 }
            );
        }

        if (sanitizedSubject.length < 5) {
            return NextResponse.json(
                { error: 'Subject must be at least 5 characters long' },
                { status: 400 }
            );
        }

        if (sanitizedMessage.length < 10) {
            return NextResponse.json(
                { error: 'Message must be at least 10 characters long' },
                { status: 400 }
            );
        }

        const emailContent = `
        New Contact Form Submission from Portfolio Website:
        
        Name: ${sanitizedName}
        Email: ${sanitizedEmail}
        Subject: ${sanitizedSubject}
        
        Message:
        ${sanitizedMessage}
        
        ---
        Sent from chaymafarhat.com portfolio contact form
        `;

        const htmlEmailContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">New Contact Form Submission</h2>
            <p><strong>From:</strong> ${sanitizedName} (${sanitizedEmail})</p>
            <p><strong>Subject:</strong> ${sanitizedSubject}</p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 15px 0;">
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${sanitizedMessage}</p>
            </div>
            <hr>
            <p style="color: #666; font-size: 12px;">
            Sent from chaymafarhat.com portfolio contact form
            </p>
        </div>
        `;

        const transporter = createTransporter();

        await transporter.sendMail({
            from: `"Portfolio Contact Form" <${process.env.IONOS_EMAIL}>`,
            to: process.env.IONOS_EMAIL,
            replyTo: sanitizedEmail,
            subject: `Portfolio Contact: ${sanitizedSubject}`,
            text: emailContent,
            html: htmlEmailContent,
        });

        return NextResponse.json(
            { success: true, message: 'Email sent successfully' },
            { status: 200 }
        );

    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Failed to send email. Please try again later.' },
            { status: 500 }
        );
    }
}