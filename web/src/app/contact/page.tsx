"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setStatus("Sending...");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("Sent. Thanks!");
    } catch {
      setStatus("Something went wrong. Please try again.");
    }
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-3">Contact</h1>
      <p className="text-sm text-black/70 dark:text-white/70 mb-6">
        Prefer LinkedIn messages. Alternatively, use this form.
      </p>
      <form
        action={async (fd) => onSubmit(fd)}
        className="grid grid-cols-1 gap-4 max-w-md"
      >
        <input name="name" placeholder="Name" className="border p-2 rounded" required />
        <input name="email" placeholder="Email" type="email" className="border p-2 rounded" required />
        <textarea name="message" placeholder="Message" className="border p-2 rounded h-32" required />
        <button type="submit" className="border rounded px-4 py-2">Send</button>
        {status && <p className="text-sm">{status}</p>}
      </form>
    </section>
  );
}


