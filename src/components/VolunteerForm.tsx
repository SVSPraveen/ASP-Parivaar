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

export default function VolunteerForm() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<StatusState | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    const trimmedName = fullName.trim();
    const trimmedMobile = mobile.trim();
    const trimmedEmail = email.trim();
    const trimmedAddress = address.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus({ type: "error", message: "Please enter your full name." });
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(trimmedMobile)) {
      setStatus({
        type: "error",
        message: "Please enter a valid 10-digit Indian mobile number.",
      });
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setSubmitting(true);

    try {
      const response = await apiFetch<ApiResponse>("/api/volunteer/join", {
        method: "POST",
        body: JSON.stringify({
          fullName: trimmedName,
          mobile: trimmedMobile,
          email: trimmedEmail,
          address: trimmedAddress,
          message: trimmedMessage,
        }),
      });

      if (!response.success) {
        setStatus({
          type: "error",
          message: response.message || "Submission failed. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: "Welcome to the family! We will contact you soon.",
      });
      setFullName("");
      setMobile("");
      setEmail("");
      setAddress("");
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
          message: "Unable to submit your application right now.",
          showFallbackContact: true,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-xl shadow-xl border-t-4 border-green-600">
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="vName"
              className="block text-gray-700 font-bold mb-2"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="vName"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="Enter your full name"
              required
            />
          </div>
          <div>
            <label
              htmlFor="vMobile"
              className="block text-gray-700 font-bold mb-2"
            >
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="vMobile"
              value={mobile}
              onChange={(event) => setMobile(event.target.value)}
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              placeholder="10-digit mobile number"
              title="Please enter a valid 10-digit Indian mobile number"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="vEmail"
            className="block text-gray-700 font-bold mb-2"
          >
            Email Address
          </label>
          <input
            type="email"
            id="vEmail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="vAddress"
            className="block text-gray-700 font-bold mb-2"
          >
            City / Location
          </label>
          <input
            type="text"
            id="vAddress"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            placeholder="e.g. Lucknow, Delhi"
          />
        </div>

        <div>
          <label
            htmlFor="vMessage"
            className="block text-gray-700 font-bold mb-2"
          >
            Why do you want to join?
          </label>
          <textarea
            id="vMessage"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            placeholder="Tell us a bit about yourself..."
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
              Submitting...
            </>
          ) : (
            "Submit Application"
          )}
        </button>

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={
              status.type === "success"
                ? "text-green-800 bg-green-100 p-4 rounded-lg text-center mt-4 border border-green-200"
                : "text-red-800 bg-red-100 p-4 rounded-lg text-center mt-4 border border-red-200"
            }
          >
            {status.type === "success" ? (
              <>
                <i className="fas fa-check-circle mr-2" aria-hidden="true" />
                <strong>Welcome to the family!</strong>
                <br />
                We will contact you soon.
              </>
            ) : (
              <>
                <i
                  className="fas fa-exclamation-triangle mr-2"
                  aria-hidden="true"
                />
                <strong>Submission Notice:</strong> {status.message}
                {status.showFallbackContact && (
                  <p className="mt-2 text-sm">
                    If the backend is offline, please email your details to{" "}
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
