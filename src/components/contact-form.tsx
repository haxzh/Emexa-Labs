"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/site";

type FormStatus = {
  kind: "success" | "error";
  message: string;
} | null;

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const endpoint =
      process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "/api/contact";

    setLoading(true);
    setStatus(null);

    try {
      const form = event.currentTarget;
      const body = Object.fromEntries(new FormData(form).entries());
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const result: unknown = await response.json().catch(() => null);
        const code =
          typeof result === "object" && result !== null && "code" in result
            ? result.code
            : undefined;
        const message =
          code === "EMAILJS_FORBIDDEN"
            ? "EmailJS denied the request. Check its Public Key, Service ID, Template ID, and allowed origins."
            : code === "EMAILJS_SERVICE_NOT_FOUND"
              ? "EmailJS could not find this Service ID. Check it matches the service in the same account as your API keys."
            : code === "EMAILJS_REJECTED"
              ? "EmailJS could not accept the message. Check the email service and template settings."
              : code === "CONTACT_NOT_CONFIGURED"
                ? "The contact service is not configured. Please try again later."
                : "The message could not be sent. Check the connection and try again.";
        setStatus({ kind: "error", message });
        return;
      }

      form.reset();
      setStatus({ kind: "success", message: "Your message was sent successfully." });
    } catch {
      setStatus({
        kind: "error",
        message: "The message could not be sent. Check the connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">Full name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="form-field">
        <label htmlFor="contact-phone">Phone number</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="form-field">
        <label htmlFor="contact-service">Service</label>
        <select id="contact-service" name="service" defaultValue="" required>
          <option value="" disabled>Select a service</option>
          {services.map((service) => (
            <option value={service.id} key={service.id}>{service.title}</option>
          ))}
        </select>
      </div>
      <div className="form-field form-field-full">
        <label htmlFor="contact-budget">Project budget (optional)</label>
        <select id="contact-budget" name="budget" defaultValue="">
          <option value="">Not decided</option>
          <option value="discuss">Prefer to discuss</option>
          <option value="not-specified">Not ready to share</option>
        </select>
      </div>
      <div className="form-field form-field-full">
        <label htmlFor="contact-details">Project details</label>
        <textarea
          id="contact-details"
          name="details"
          placeholder="What are you hoping to build or improve?"
          required
        />
      </div>
      <p className="form-footnote">
        Your message is sent through our contact service when you submit.
      </p>
      <button className="button form-field-full" type="submit" disabled={loading}>
        {loading ? "Sending…" : "Send message"}
        <ArrowUpRight aria-hidden="true" size={17} />
      </button>
      {status ? (
        <p className="form-status" data-kind={status.kind} role={status.kind === "error" ? "alert" : "status"}>
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
