"use client";

import { PageHero } from "../components/PageHero";

import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Label } from "@/app/components/ui/label";



export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }


      setIsSuccess(true);
      toast.success("Message sent — we'll get back to you soon.");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setIsSuccess(false); 
  };

  return (
    <>
      <PageHero title="Work with us" image="/IMG_7327.png" position="50% 55%">Tell us what you’re working on, the question you want to answer and any deadlines.</PageHero>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:px-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
      <div className="min-w-0">
        <h2 className="mb-3 text-2xl">Prefer email?</h2>
        <a href="mailto:contact@lumnusconsulting.net" className="break-words text-lg underline underline-offset-4">contact@lumnusconsulting.net</a>
      </div>
      <form
        onSubmit={handleSubmit}
        className="min-w-0 space-y-6"
      >
        <div className="space-y-2">
          <Label htmlFor="contact-name" className="mb-2 block text-lg font-medium">Name</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-surface rounded-lg"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email" className="mb-2 block text-lg font-medium">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-surface rounded-lg"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-subject" className="mb-2 block text-lg font-medium">Subject</Label>
          <Input
            id="contact-subject"
            name="subject"
            autoComplete="off"
            value={formData.subject}
            onChange={handleChange}
            required
            className="bg-surface rounded-lg"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-message" className="mb-2 block text-lg font-medium">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            autoComplete="off"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="bg-surface rounded-lg"
          />
        </div>

        <button
          type="submit"
          disabled={isSending || isSuccess}
          className="w-full bg-brand hover:bg-brand-light text-brand-foreground py-3 rounded-full transition-all hover:shadow-lg active:scale-[0.98]"
        >
          {isSending
            ? "Sending…"
            : isSuccess
            ? "Message sent"
            : "Send Message"}
        </button>
      </form>
  </section>
    </>
  );
}
