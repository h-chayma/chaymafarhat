"use client";

import type React from "react";
import { JSX, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  Phone,
  MessageSquare,
  Github,
  Linkedin,
  Instagram,
  Send,
} from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { SocialLink } from "@/components/social-link";
import { ContactItem } from "@/components/contact-item";

export default function ContactPage(): JSX.Element {
  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedbackMessage("");

    try {
      const response = await fetch("https://usebasin.com/f/d30d28826c34", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        setFeedbackMessage("Message sent successfully! 🎉");
        setFormState({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed to send message.");
      }
    } catch (error) {
      setFeedbackMessage("Oops! Failed to send. Please try again 😢");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="rgba(244, 114, 182, 0.15)"
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-4 mb-12"
          >
            <div className="inline-block rounded-full bg-pink-400/10 px-3 py-1 text-sm text-pink-400 mb-4">
              Get In Touch
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
              Let's Create Something Amazing
            </h1>
            <p className="text-gray-400 max-w-[600px]">
              Have a project in mind or just want to say hello? I'd love to hear from you. Fill out the form below or
              reach out through any of the contact methods.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mt-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-300">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300">
                    Email
                  </label>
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
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-300">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-300">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message"
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                {feedbackMessage && (
                  <div className="text-center text-sm text-pink-400 font-medium mb-4">
                    {feedbackMessage}
                  </div>
                )}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-pink-500 hover:bg-pink-600 text-white rounded-full w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4 mr-2" />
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
              <div className="bg-[#111] border border-white/10 rounded-xl p-6 space-y-6">
                <h2 className="text-xl font-bold">Contact Information</h2>
                <div className="space-y-4">
                  <ContactItem icon={<Mail className="h-5 w-5" />} label="Email" value="chaymafarhat16@gmail.com" />
                  <ContactItem icon={<Phone className="h-5 w-5" />} label="Phone" value="+216 208 385 07" />
                  <ContactItem icon={<MessageSquare className="h-5 w-5" />} label="WhatsApp" value="+216 208 385 07" />
                </div>
              </div>

              <div className="bg-[#111] border border-white/10 rounded-xl p-6 space-y-6">
                <h2 className="text-xl font-bold">Connect With Me</h2>
                <div className="grid grid-cols-3 gap-4">
                  <SocialLink href="https://github.com/h-chayma" icon={<Github className="h-6 w-6 text-pink-400" />} label="GitHub" />
                  <SocialLink href="https://www.linkedin.com/in/chayma-farhat" icon={<Linkedin className="h-6 w-6 text-pink-400" />} label="LinkedIn" />
                  <SocialLink href="https://instagram.com" disabled icon={<Instagram className="h-6 w-6 text-pink-400" />} label="Instagram" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}