"use client";

import type React from "react";
import { JSX, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MessageSquare, Github, Linkedin, Instagram, Send } from "lucide-react";
import { SocialLink } from "@/components/social-link";
import { ContactItem } from "@/components/contact-item";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Label } from "@/components/ui/label";
import { validateForm } from "@/lib/utils";
import { FormState } from "@/types/form-state";

export default function ContactPage(): JSX.Element {
  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormState({
      ...formState,
      [name]: value,
    });

    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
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
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const result = await response.json();

      if (response.ok) {
        setFeedbackMessage("Message sent successfully! I'll get back to you soon.");
        setFormState({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error(result.error || "Failed to send message.");
      }
    } catch (error) {
      setFeedbackMessage("Oops! Something went wrong. Please try again or email me directly at contact@chaymafarhat.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-4 mb-12"
          >
            <Badge className="px-3 py-1 mb-4 text-sm">
              Get In Touch
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground">
              Let's Create Something Amazing
            </h1>
            <div className="max-w-[600px]">
              <TextGenerateEffect
                words="Have a project in mind or just want to say hello? I'd love to hear from you. Fill out the form below or reach out through any of the contact methods."
              />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mt-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {errors.length > 0 && (
                  <Card className="p-4 bg-destructive/20">
                    <ul className="text-sm text-destructive-foreground space-y-1">
                      {errors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </Card>
                )}

                <div className="space-y-3">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email address"
                    value={formState.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                    minLength={5}
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message"
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    required
                    minLength={10}
                    className="min-h-[100px] resize-none"
                  />
                </div>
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
                  <Send className="mr-2" />
                  {isSubmitting ? "Sending..." : "Send Message"}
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
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ContactItem
                    icon={<Mail className="h-5 w-5" />}
                    label="Professional Email"
                    value="contact@chaymafarhat.com"
                  />
                  <ContactItem
                    icon={<Phone className="h-5 w-5" />}
                    label="Phone"
                    value="+216 208 385 07"
                  />
                  <ContactItem
                    icon={<MessageSquare className="h-5 w-5" />}
                    label="WhatsApp"
                    value="+216 208 385 07"
                  />
                </CardContent>
              </Card>

              <Card className="bg-muted-foreground/10">
                <CardHeader>
                  <CardTitle>Connect With Me</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <SocialLink
                      href="https://github.com/h-chayma"
                      icon={<Github className="h-6 w-6 text-accent" />}
                      label="GitHub"
                    />
                    <SocialLink
                      href="https://www.linkedin.com/in/chayma-farhat"
                      icon={<Linkedin className="h-6 w-6 text-accent" />}
                      label="LinkedIn"
                    />
                    <SocialLink
                      href="https://instagram.com"
                      disabled
                      icon={<Instagram className="h-6 w-6 text-accent" />}
                      label="Instagram"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}