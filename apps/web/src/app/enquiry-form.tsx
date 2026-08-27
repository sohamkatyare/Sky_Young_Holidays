"use client";

import { FormEvent } from "react";

export function EnquiryForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    form.reset();
    window.alert("Thanks. We will get back to you with a plan shortly.");
  }

  return (
    <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
      <input
        name="name"
        required
        placeholder="Your name"
        className="rounded-2xl border border-navy/10 bg-white px-4 py-3"
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        className="rounded-2xl border border-navy/10 bg-white px-4 py-3"
      />
      <input
        name="destination"
        placeholder="Destination or package"
        className="rounded-2xl border border-navy/10 bg-white px-4 py-3"
      />
      <textarea
        name="notes"
        rows={4}
        placeholder="Travel dates, group size, anything we should know"
        className="rounded-2xl border border-navy/10 bg-white px-4 py-3"
      />
      <button
        type="submit"
        className="rounded-full bg-navy px-6 py-3 text-sm font-medium text-white"
      >
        Send enquiry
      </button>
    </form>
  );
}
