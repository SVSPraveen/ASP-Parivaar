"use client";

import { FormEvent, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/config";
import type { ApiResponse } from "@/lib/types";

interface StatusState {
  type: "success" | "error";
  message: string;
  showFallbackContact?: boolean;
}

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<StatusState | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus({ type: "error", message: "Please enter your name." });
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        type: "error",
        message: "Please provide a valid email address.",
      });
      return;
    }

    if (!trimmedMessage) {
      setStatus({ type: "error", message: "Please enter your message." });
      return;
    }

    setSubmitting(true);

    try {
      const response = await apiFetch<ApiResponse>("/api/contact/submit", {
        method: "POST",
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      if (!response.success) {
        setStatus({
          type: "error",
          message: response.message || "Failed to send message.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: "Message Sent Successfully!",
      });
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      if (err instanceof ApiError) {
        const isConnectivityIssue =
          err.isNetworkError || err.isTimeout || err.status >= 500;
        setStatus({
          type: "error",
          message: err.message,
          showFallbackContact: isConnectivityIssue,
        });
      } else {
        setStatus({
          type: "error",
          message: "Error sending message.",
          showFallbackContact: true,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-8 md:p-10 rounded-xl shadow-lg border border-gray-100">
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div>
          <label
            htmlFor="cName"
            className="block text-gray-700 font-bold mb-2"
          >
            Your Name
          </label>
          <input
            type="text"
            id="cName"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
            placeholder="Enter your name"
            required
          />
        </div>
        <div>
          <label
            htmlFor="cEmail"
            className="block text-gray-700 font-bold mb-2"
          >
            Email Address
          </label>
          <input
            type="email"
            id="cEmail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
            placeholder="Enter your email"
            required
          />
        </div>
        <div>
          <label
            htmlFor="cSubject"
            className="block text-gray-700 font-bold mb-2"
          >
            Subject
          </label>
          <input
            type="text"
            id="cSubject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
            placeholder="Enter the subject"
          />
        </div>
        <div>
          <label
            htmlFor="cMessage"
            className="block text-gray-700 font-bold mb-2"
          >
            Message
          </label>
          <textarea
            id="cMessage"
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
            placeholder="Write your message here..."
            required
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-green-700 hover:bg-green-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-lg text-base transition-colors cursor-pointer"
        >
          {submitting ? (
            <>
              <i className="fas fa-spinner fa-spin mr-2" aria-hidden="true" />
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </button>

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={
              status.type === "success"
                ? "rounded-lg p-3 text-center mt-4 text-sm font-bold bg-green-100 text-green-800 border border-green-200"
                : "rounded-lg p-3 text-center mt-4 text-sm font-bold bg-red-100 text-red-800 border border-red-200"
            }
          >
            {status.type === "success" ? (
              <>
                <i className="fas fa-check-circle mr-2" aria-hidden="true" />
                {status.message}
              </>
            ) : (
              <>
                <i
                  className="fas fa-exclamation-triangle mr-2"
                  aria-hidden="true"
                />
                {status.message}
                {status.showFallbackContact && (
                  <p className="mt-2 font-normal">
                    If the backend is offline, please email directly to{" "}
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="underline font-bold"
                    >
                      {CONTACT_INFO.email}
                    </a>{" "}
                    or WhatsApp{" "}
                    <a
                      href={SOCIAL_LINKS.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-bold"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                    .
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
