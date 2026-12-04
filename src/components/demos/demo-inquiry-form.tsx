"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type DemoInquiryFormProps = {
  buttonLabel: string;
  mode: "reservation" | "membership";
};

export function DemoInquiryForm({
  buttonLabel,
  mode,
}: DemoInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="demo-inquiry-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Email address
        <input name="email" type="email" autoComplete="email" required />
      </label>
      {mode === "reservation" ? (
        <>
          <label>
            Preferred date
            <input name="date" type="date" required />
          </label>
          <label>
            Preferred time
            <select name="time" defaultValue="Dinner">
              <option>Lunch</option>
              <option>Dinner</option>
            </select>
          </label>
          <label>
            Guests
            <select name="guests" defaultValue="2">
              <option value="1">1 guest</option>
              <option value="2">2 guests</option>
              <option value="3">3 guests</option>
              <option value="4">4 guests</option>
              <option value="5">5 or more</option>
            </select>
          </label>
        </>
      ) : (
        <label>
          Training interest
          <select name="interest" defaultValue="Strength training">
            <option>Strength training</option>
            <option>Group classes</option>
            <option>Personal coaching</option>
          </select>
        </label>
      )}
      <button className="demo-button" type="submit">
        {buttonLabel}
        <ArrowUpRight aria-hidden="true" size={17} />
      </button>
      <p className="demo-form-note" role="status">
        {submitted
          ? "This is a website concept; no request was sent."
          : "Demo form only. Submissions are not sent."}
      </p>
    </form>
  );
}
