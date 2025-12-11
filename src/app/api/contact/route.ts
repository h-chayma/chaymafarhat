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

const validateFormData = (name: string, email: string, subject: string, message: string): string[] => {
    const errors: string[] = [];

    if (!name || !email || !subject || !message) {
        errors.push('All fields are required');
    }

    if (name.length < 2) {
        errors.push('Name must be at least 2 characters long');
    }

    if (!isValidEmail(email)) {
        errors.push('Please provide a valid email address');
    }

    if (subject.length < 5) {
        errors.push('Subject must be at least 5 characters long');
    }

    if (message.length < 10) {
        errors.push('Message must be at least 10 characters long');
    }

    return errors;
};

const createEmailContent = (name: string, email: string, subject: string, message: string) => {
    const textContent = `
New Portfolio Contact Form Submission

From: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

---
Sent from chaymafarhat.com portfolio`.trim();

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Form Submission</title>
    <style>
        /* Email styles remain the same */
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>New Message Received</h1>
            <p>Someone reached out through your portfolio</p>
            <div class="email-badge">Contact Form Submission</div>
        </div>
        
        <div class="email-content">
            <div class="sender-info">
                <div class="info-grid">
                    <div class="info-item">
                        <div class="info-content">
                            <h3>Name</h3>
                            <p>${name}</p>
                        </div>
                    </div>
                    
                    <div class="info-item">
                        <div class="info-content">
                            <h3>Email</h3>
                            <p>${email}</p>
                        </div>
                    </div>
                    
                    <div class="info-item">
                        <div class="info-content">
                            <h3>Subject</h3>
                            <p>${subject}</p>
                        </div>
                    </div>
                </div>
                
                <div style="text-align: center;">
                    <a href="mailto:${email}" 
                    style="background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%); 
                            color: white; 
                            padding: 12px 30px; 
                            border-radius: 8px; 
                            text-decoration: none; 
                            font-weight: 600;
                            display: inline-block;
                            transition: transform 0.2s;">
                    Reply to ${name.split(' ')[0]}
                    </a>
                </div>
            </div>
            
            <div class="message-section">
                <h2>Message Content</h2>
                <div class="message-content">
                    ${message}
                </div>
            </div>
        </div>
        
        <div class="email-footer">
            <p class="footer-text">
                This message was sent from your portfolio website at 
                <a href="https://chaymafarhat.com" class="website-link">chaymafarhat.com</a>
            </p>
            <p class="timestamp">
                Received on ${new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })}
            </p>
        </div>
    </div>
</body>
</html>`.trim();

    return { textContent, htmlContent };
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, subject, message } = body;

        const validationErrors = validateFormData(name, email, subject, message);
        if (validationErrors.length > 0) {
            return NextResponse.json(
                { error: validationErrors[0] },
                { status: 400 }
            );
        }

        const sanitizedName = sanitizeInput(name);
        const sanitizedEmail = sanitizeInput(email);
        const sanitizedSubject = sanitizeInput(subject);
        const sanitizedMessage = sanitizeInput(message);

        const { textContent, htmlContent } = createEmailContent(
            sanitizedName,
            sanitizedEmail,
            sanitizedSubject,
            sanitizedMessage
        );

        const transporter = createTransporter();

        await transporter.sendMail({
            from: `"Chayma Farhat Portfolio" <${process.env.IONOS_EMAIL}>`,
            to: process.env.IONOS_EMAIL,
            replyTo: sanitizedEmail,
            subject: `New Portfolio Message: ${sanitizedSubject}`,
            text: textContent,
            html: htmlContent,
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