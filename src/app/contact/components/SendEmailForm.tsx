"use client";

import React, { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const SendEmailForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const isSending = status === "sending";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formObject = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");

    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formObject),
      });
      if (!response.ok) {
        throw new Error(`Sending failed with status ${response.status}`);
      }
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-sm font-medium">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            className="field"
            required
          />
        </label>
        <label className="block">
          Your e-mail
          <input
            type="email"
            name="email"
            autoComplete="email"
            className="field"
            required
          />
        </label>
      </div>
      <label className="block">
        Subject
        <input type="text" name="subject" className="field" required />
      </label>
      <label className="block">
        Message
        <textarea name="content" rows={5} className="field" required />
      </label>
      <button
        type="submit"
        disabled={isSending}
        className="btn btn-primary w-full text-base disabled:cursor-default disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {isSending ? "Sending…" : "Send"}
      </button>
      <p role="status" className="min-h-5">
        {status === "sent" && "Email sent. Thank you, I'll get back to you."}
        {status === "error" &&
          "The email wasn't sent. Try again, or write to me directly at the address on this page."}
      </p>
    </form>
  );
};

export default SendEmailForm;
