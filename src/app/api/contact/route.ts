import { isValidEmail } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';

const sanitizeInput = (input: string): string => {
    return input.trim().replace(/<[^>]*>/g, '');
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

        const basinResponse = await fetch('https://usebasin.com/f/d30d28826c34', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: sanitizedName,
                email: sanitizedEmail,
                subject: sanitizedSubject,
                message: sanitizedMessage,
            }),
        });

        if (!basinResponse.ok) {
            throw new Error('Failed to submit form to Basin');
        }

        return NextResponse.json(
            { success: true, message: 'Form submitted successfully' },
            { status: 200 }
        );

    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}