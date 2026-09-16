"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { validateForm } from "@/lib/utils";
import { FormState } from "@/types/form-state";
import { FORM_INITIAL_STATE } from "@/constants/form-initial-state";
import { formFields } from "@/constants/form-fields";

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(FORM_INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setFormState((current) => ({ ...current, [event.target.name]: event.target.value })); if (errors.length) setErrors([]); };
  const handleSubmit = async (event: FormEvent) => { event.preventDefault(); const validationErrors = validateForm(formState); if (validationErrors.length) { setErrors(validationErrors); return; } setIsSubmitting(true); setFeedbackMessage(""); try { const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formState) }); const result = await response.json(); if (!response.ok) throw new Error(result.error); setFeedbackMessage("Message sent successfully. I'll get back to you within 24 hours."); setFormState(FORM_INITIAL_STATE); } catch { setFeedbackMessage("Something went wrong. Please email contact@chaymafarhat.com directly."); } finally { setIsSubmitting(false); } };
  return <form onSubmit={handleSubmit} className="flex flex-col gap-6">{errors.length > 0 && <Card className="border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive-foreground"><ul className="flex flex-col gap-1">{errors.map((error) => <li key={error}>{error}</li>)}</ul></Card>}{formFields.map((field) => <div key={field.id} className="flex flex-col gap-2"><Label htmlFor={field.id}>{field.label}</Label>{field.type === "textarea" ? <Textarea id={field.id} name={field.name} placeholder={field.placeholder} rows={field.rows} value={formState[field.name as keyof FormState]} onChange={handleChange} required minLength={field.minLength} className="min-h-32 resize-none bg-background" /> : <Input id={field.id} name={field.name} type={field.type} placeholder={field.placeholder} value={formState[field.name as keyof FormState]} onChange={handleChange} required minLength={field.minLength} className="bg-background" />}</div>)}<Card className="border-border bg-muted p-4 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">What happens next?</strong> I&apos;ll review your details and share initial thoughts within 24 hours.</Card>{feedbackMessage && <Card aria-live="polite" className="border-primary/40 bg-primary/10 p-4 text-sm text-primary">{feedbackMessage}</Card>}<Button type="submit" disabled={isSubmitting} className="w-full"> <Send data-icon="inline-start" />{isSubmitting ? "Sending your message..." : "Send project details"}</Button></form>;
}
