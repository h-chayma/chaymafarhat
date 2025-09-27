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
        New Portfolio Contact Form Submission

        From: ${sanitizedName}
        Email: ${sanitizedEmail}
        Subject: ${sanitizedSubject}

        Message:
        ${sanitizedMessage}

        ---
        Sent from chaymafarhat.com portfolio`.trim();

        const htmlEmailContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>New Contact Form Submission</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
                
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    line-height: 1.6;
                    color: #374151;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    padding: 20px;
                }
                
                .email-container {
                    max-width: 600px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
                }
                
                .email-header {
                    background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%);
                    color: white;
                    padding: 40px 30px;
                    text-align: center;
                }
                
                .email-header h1 {
                    font-size: 28px;
                    font-weight: 700;
                    margin-bottom: 8px;
                }
                
                .email-header p {
                    font-size: 16px;
                    opacity: 0.9;
                    font-weight: 400;
                }
                
                .email-badge {
                    display: inline-block;
                    background: rgba(255, 255, 255, 0.2);
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-size: 14px;
                    font-weight: 500;
                    margin-top: 10px;
                }
                
                .email-content {
                    padding: 40px 30px;
                }
                
                .sender-info {
                    background: #F8FAFC;
                    border-radius: 12px;
                    padding: 24px;
                    margin-bottom: 30px;
                    border-left: 4px solid #8B5CF6;
                }
                
                .info-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 16px;
                    margin-bottom: 24px;
                }
                
                .info-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                
                .info-content h3 {
                    font-size: 12px;
                    font-weight: 600;
                    color: #6B7280;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    margin-bottom: 4px;
                }
                
                .info-content p {
                    font-size: 16px;
                    font-weight: 500;
                    color: #1F2937;
                }
                
                .message-section {
                    background: #FFFFFF;
                    border: 1px solid #E5E7EB;
                    border-radius: 12px;
                    padding: 24px;
                }
                
                .message-section h2 {
                    font-size: 18px;
                    font-weight: 600;
                    color: #1F2937;
                    margin-bottom: 16px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                
                .message-content {
                    background: #F9FAFB;
                    padding: 20px;
                    border-radius: 8px;
                    border-left: 3px solid #10B981;
                    font-size: 15px;
                    line-height: 1.7;
                    white-space: pre-wrap;
                    color: #4B5563;
                }
                
                .email-footer {
                    background: #F8FAFC;
                    padding: 24px 30px;
                    text-align: center;
                    border-top: 1px solid #E5E7EB;
                }
                
                .footer-text {
                    font-size: 14px;
                    color: #6B7280;
                    margin-bottom: 8px;
                }
                
                .website-link {
                    color: #8B5CF6;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 15px;
                }
                
                .timestamp {
                    font-size: 12px;
                    color: #9CA3AF;
                    margin-top: 8px;
                }
                
                @media (max-width: 600px) {
                    .email-header {
                        padding: 30px 20px;
                    }
                    
                    .email-content {
                        padding: 30px 20px;
                    }
                    
                    .info-grid {
                        grid-template-columns: 1fr;
                    }
                    
                    .email-header h1 {
                        font-size: 24px;
                    }
                }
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
                                    <p>${sanitizedName}</p>
                                </div>
                            </div>
                            
                            <div class="info-item">
                                <div class="info-content">
                                    <h3>Email</h3>
                                    <p>${sanitizedEmail}</p>
                                </div>
                            </div>
                            
                            <div class="info-item">
                                <div class="info-content">
                                    <h3>Subject</h3>
                                    <p>${sanitizedSubject}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div style="text-align: center;">
                            <a href="mailto:${sanitizedEmail}" 
                            style="background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%); 
                                    color: white; 
                                    padding: 12px 30px; 
                                    border-radius: 8px; 
                                    text-decoration: none; 
                                    font-weight: 600;
                                    display: inline-block;
                                    transition: transform 0.2s;">
                            Reply to ${sanitizedName.split(' ')[0]}
                            </a>
                        </div>
                    </div>
                    
                    <div class="message-section">
                        <h2>Message Content</h2>
                        <div class="message-content">
                            ${sanitizedMessage}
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
        </html>
        `.trim();

        const transporter = createTransporter();

        await transporter.sendMail({
            from: `"Chayma Farhat Portfolio" <${process.env.IONOS_EMAIL}>`,
            to: process.env.IONOS_EMAIL,
            replyTo: sanitizedEmail,
            subject: `New Portfolio Message: ${sanitizedSubject}`,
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