"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SocialLink } from "@/components/social-link";
import { ContactItem } from "@/components/contact-item";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { validateForm } from "@/lib/utils";
import { FormState } from "@/types/form-state";
import { FORM_INITIAL_STATE } from "@/constants/form-initial-state";
import { formFields } from "@/constants/form-fields";
import { contactItems } from "@/constants/contact-items";
import { socialLinks } from "@/constants/social-links";
import { PageWrapper } from "@/components/page-wrapper";
import { PageHeader } from "@/components/page-header";
import { IconSend } from "@tabler/icons-react";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>(FORM_INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [website, setWebsite] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value,
    }));

    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm(formState);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setFeedbackMessage("");
    setErrors([]);

    try {
      const response = await fetch("/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formState,
          website,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      setFeedbackMessage(
        "Message sent successfully! I'll review your project and get back to you within 24 hours."
      );

      setFormState(FORM_INITIAL_STATE);
      setWebsite("");

    } catch (error) {
      console.error("Contact form error:", error);

      setFeedbackMessage(
        "Oops! Something went wrong. Please try again or email me directly at contact@chaymafarhat.com"
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageWrapper>
      <PageHeader
        badge="Let's Collaborate"
        title="Let's Create Something Amazing Together"
        subtitle="Have a project in mind or just want to say hello? I'd love to hear from you. Fill out the form below or reach out through any of the contact methods."
      />

      <div className="grid md:grid-cols-2 gap-12 mt-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px]"
            />

            {errors.length > 0 && (
              <Card className="p-4 bg-destructive/20">
                <ul className="text-sm text-destructive-foreground space-y-1">
                  {errors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </Card>
            )}

            {formFields.map((field) => (
              <div key={field.id} className="space-y-3">
                <Label htmlFor={field.id}>{field.label}</Label>
                {field.type === "textarea" ? (
                  <Textarea
                    id={field.id}
                    name={field.name}
                    placeholder={field.placeholder}
                    rows={field.rows}
                    value={formState[field.name as keyof FormState]}
                    onChange={handleChange}
                    required
                    minLength={field.minLength}
                    className="min-h-[120px] resize-none"
                  />
                ) : (
                  <Input
                    id={field.id}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formState[field.name as keyof FormState]}
                    onChange={handleChange}
                    required
                    minLength={field.minLength}
                  />
                )}
              </div>
            ))}

            <Card className="p-4 bg-primary/5 border-primary/20">
              <p className="text-sm text-muted-foreground">
                <strong>What happens next?</strong> I'll review your project details,
                provide initial thoughts within 24 hours, and schedule a call to discuss
                how we can achieve your goals together.
              </p>
            </Card>

            {feedbackMessage && (
              <Card className={`text-center text-sm p-3 rounded-md ${feedbackMessage.includes("successfully")
                ? "bg-green-400/20 text-green-300"
                : "bg-destructive/20 text-destructive-foreground"
                }`}>
                {feedbackMessage}
              </Card>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <IconSend className="mr-2" />
              {isSubmitting ? "Sending Your Message..." : "Send Project Details"}
            </Button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-8"
        >
          <Card className="bg-muted-foreground/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>Why Work With Me?</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-medium text-accent">Technical + Strategic</h4>
                <p className="text-sm text-muted-foreground">
                  Get both expert development AND strategic thinking in one package.
                  I build with business goals and user needs in mind from day one.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-accent">28+ Projects Delivered</h4>
                <p className="text-sm text-muted-foreground">
                  Proven experience across web, mobile, and API development.
                  I've successfully delivered everything from AI tools to cultural archives.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-accent">Clear Communication</h4>
                <p className="text-sm text-muted-foreground">
                  Regular updates, transparent process, and collaborative approach.
                  You'll always know exactly where your project stands.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted-foreground/10">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {contactItems.map((item) => (
                <ContactItem key={item.label} {...item} />
              ))}
            </CardContent>
          </Card>

          <Card className="bg-muted-foreground/10">
            <CardHeader>
              <CardTitle>Connect & Explore</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {socialLinks.map((link) => (
                  <SocialLink key={link.label} {...link} />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Follow for project updates, technical insights, and thoughts on
                combining development with strategic thinking.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </PageWrapper>
  );
}