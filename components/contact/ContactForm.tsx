"use client";

import { useState } from "react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

import { contactService } from "@/services/contact.service";

interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialFormData: ContactFormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const serviceOptions = [
  "AI & Machine Learning Solutions",
  "Intelligent Automation",
  "Enterprise Software",
  "Web Development",
  "Mobile App Development",
  "Technology Consultation",
  "Other",
];

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");

  // Supports +91XXXXXXXXXX / 91XXXXXXXXXX
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }

  return digits;
}

function getErrorMessage(error: unknown): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = (
      error as {
        response?: {
          data?: {
            message?: string;
          };
        };
      }
    ).response;

    if (response?.data?.message) {
      return response.data.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to send your message. Please try again.";
}

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
        HTMLTextAreaElement |
        HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (loading) {
      return;
    }

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const name = formData.name.trim();
      const company = formData.company.trim();
      const email = formData.email.trim();
      const normalizedPhone =
        normalizePhone(formData.phone);
      const service = formData.service.trim();
      const message = formData.message.trim();

      if (!name) {
        setError("Full Name is required.");
        return;
      }

      if (name.length < 2) {
        setError("Please enter a valid Full Name.");
        return;
      }

      if (!email) {
        setError("Email Address is required.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Please enter a valid Email Address.");
        return;
      }

      if (normalizedPhone.length !== 10) {
        setError(
          "Phone Number must be a valid 10-digit Indian mobile number."
        );
        return;
      }

      if (!service) {
        setError("Please select a service.");
        return;
      }

      if (message.length < 20) {
        setError(
          "Project Details must contain at least 20 characters."
        );
        return;
      }

      /*
       * The backend ContactRequest does not have a
       * separate company field.
       *
       * Preserve company information inside the
       * message instead of losing it.
       */
      const finalMessage = company
        ? `Company: ${company}\n\nProject Details:\n${message}`
        : message;

      await contactService.submit({
        fullName: name,
        email,
        phoneNumber: normalizedPhone,
        subject: service || "General Inquiry",
        message: finalMessage,
      });

      setSuccess(
        "Thank you! Your message has been submitted successfully. We will review your inquiry and get back to you."
      );

      setFormData({
        ...initialFormData,
      });
    } catch (err: unknown) {
      console.error(
        "Contact submission failed:",
        err
      );

      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact-form"
      className="bg-slate-50 py-20 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 sm:text-sm">
            Contact Form
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Tell Us About Your Project
          </h2>

          <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Share your requirements, business challenge, or idea and
            we&apos;ll explore the next steps with you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-describedby={
            success
              ? "contact-success"
              : error
                ? "contact-error"
                : undefined
          }
          className="mx-auto mt-12 max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:mt-16 sm:p-10"
        >
          <div className="grid gap-7 md:grid-cols-2">
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              autoComplete="name"
              required
            />

            <Input
              label="Company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your company name"
              autoComplete="organization"
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            <Input
              label="Phone Number"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 9876543210"
              autoComplete="tel"
              required
            />

            <div className="md:col-span-2">
              <label
                htmlFor="service"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Service Interested In
              </label>

              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <option value="">
                  Select a service
                </option>

                {serviceOptions.map((service) => (
                  <option
                    key={service}
                    value={service}
                  >
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <Textarea
                label="Project Details"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project, business challenge, goals, or requirements..."
                rows={7}
                required
              />

              <p className="mt-2 text-xs text-gray-500">
                Please provide at least 20 characters.
              </p>
            </div>
          </div>

          {success && (
            <div
              id="contact-success"
              role="status"
              aria-live="polite"
              className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-700"
            >
              {success}
            </div>
          )}

          {error && (
            <div
              id="contact-error"
              role="alert"
              aria-live="assertive"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

          <div className="mt-8 flex flex-col items-center">
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="min-w-48"
            >
              {loading
                ? "Sending..."
                : "Send Message"}
            </Button>

            <p className="mt-4 text-center text-xs text-gray-500">
              By submitting this form, you are sharing your contact
              information with Vrinda AI Labs regarding your inquiry.
            </p>
          </div>
        </form>
      </Container>
    </section>
  );
}