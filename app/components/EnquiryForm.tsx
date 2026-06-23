"use client";

import { FormEvent, useState } from "react";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/devasad24@gmail.com";

type SubmitState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

export default function EnquiryForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
    message: "",
  });

  const isSubmitting = submitState.status === "loading";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setSubmitState({ status: "loading", message: "Sending..." });

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      form.reset();
      setSubmitState({
        status: "success",
        message: "Thank you — your enquiry has been sent.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Something went wrong. Please try again or email directly.",
      });
    }
  }

  return (
    <form
      id="enquiry-form"
      action={FORM_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
    >
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your name"
          required
          disabled={isSubmitting}
        />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="you@company.com"
          required
          disabled={isSubmitting}
        />
      </div>
      <div className="field">
        <label htmlFor="offer">Offer (optional)</label>
        <input
          type="text"
          id="offer"
          name="offer"
          placeholder="AED or USD amount"
          disabled={isSubmitting}
        />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="What you'd use the domain for, and your offer"
          required
          disabled={isSubmitting}
        ></textarea>
      </div>
      <input type="hidden" name="_subject" value="New enquiry — pretty.ae" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      <button type="submit" disabled={isSubmitting}>
        Send enquiry
      </button>
      <div
        className={
          submitState.status === "success"
            ? "status-msg success"
            : submitState.status === "error"
              ? "status-msg error"
              : "status-msg"
        }
        id="status-msg"
        role="status"
        aria-live="polite"
      >
        {submitState.message}
      </div>
    </form>
  );
}
