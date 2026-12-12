"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import "./AppointmentForm.css";

export default function AppointmentForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setMessage("");
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.error || "Unable to submit your request. Please try again."
        );
      }

      setSuccess(true);
      setMessage(
        "Thank you! Your appointment request has been submitted successfully. Our team will contact you shortly."
      );

      form.reset();
    } catch (error) {
      setSuccess(false);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="appointment-form" onSubmit={submit}>
      <div className="appointment-form-header">
        <span className="form-eyebrow">BOOK YOUR VISIT</span>

        <h3>Request an Appointment</h3>

        <p>
          Fill in your details and our dental care team will get in touch
          with you to schedule your visit.
        </p>
      </div>

      <div className="form-grid">
        <label className="form-field">
          <span>Full Name <b>*</b></span>

          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
          />
        </label>

        <label className="form-field">
          <span>Phone Number <b>*</b></span>

          <input
            type="tel"
            name="phone"
            placeholder="+91 98765 43210"
            autoComplete="tel"
            pattern="[0-9+() -]{8,18}"
            title="Please enter a valid phone number."
            required
          />
        </label>

        <label className="form-field">
          <span>Email Address</span>

          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>

        <label className="form-field">
          <span>Interested In</span>

          <select name="treatment" defaultValue="">
            <option value="" disabled>
              Select a treatment
            </option>
            <option value="Invisalign / Clear Aligners">
              Invisalign / Clear Aligners
            </option>
            <option value="Dental Implants">Dental Implants</option>
            <option value="Teeth Whitening">Teeth Whitening</option>
            <option value="Braces">Braces</option>
            <option value="General Consultation">
              General Consultation
            </option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="form-field">
          <span>Preferred Date</span>

          <input
            type="date"
            name="preferredDate"
            min={new Date().toISOString().split("T")[0]}
          />
        </label>

        <label className="form-field form-full">
          <span>How Can We Help You?</span>

          <textarea
            name="message"
            rows={4}
            maxLength={1000}
            placeholder="Tell us about your dental concerns..."
          />
        </label>
      </div>

      <button
        type="submit"
        className="appointment-submit"
        disabled={busy}
      >
        <span>{busy ? "Submitting Request..." : "Request Appointment"}</span>

        <ArrowUpRight size={19} />
      </button>

      {message && (
        <div
          className={`form-feedback ${success ? "form-success" : "form-error"}`}
          role="status"
          aria-live="polite"
        >
          {success ? (
            <CheckCircle2 size={20} />
          ) : (
            <AlertCircle size={20} />
          )}

          <p>{message}</p>
        </div>
      )}

      <p className="form-disclaimer">
        <span>*</span> Required fields. Submitting this form does not confirm
        an appointment. Our team will contact you to confirm availability.
      </p>
    </form>
  );
}