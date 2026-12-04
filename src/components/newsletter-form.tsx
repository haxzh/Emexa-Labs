"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_FORM_ENDPOINT;

    if (!endpoint) {
      setMessage("Nothing was saved. Connect a newsletter service to enable sign-up.");
      return;
    }

    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());

    setLoading(true);
    setMessage("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        throw new Error(`Newsletter endpoint returned ${response.status}.`);
      }
      form.reset();
      setMessage("Your address was accepted by the newsletter service.");
    } catch (error) {
      console.error("Newsletter sign-up failed.", error);
      setMessage("Sign-up failed. Check the connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          required
        />
        <button className="button" type="submit" disabled={loading}>
          {loading ? "Joining…" : "Join"}
        </button>
      </form>
      {message ? <p className="newsletter-status" role="status">{message}</p> : null}
    </>
  );
}
