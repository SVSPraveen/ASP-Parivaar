"use client";

import Link from "next/link";
import Script from "next/script";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { CONTACT_INFO, RAZORPAY_KEY_ID, SOCIAL_LINKS } from "@/lib/config";
import type { DonationRecord, RazorpayOrder } from "@/lib/types";

interface RazorpayPaymentResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (response: RazorpayFailureResponse) => void
  ) => void;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayPaymentResponse) => void | Promise<void>;
  prefill: {
    name: string;
    contact: string;
    email: string;
  };
  theme: {
    color: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

type SdkStatus = "loading" | "ready" | "error";

interface ReceiptState {
  verified: boolean;
  name: string;
  amount: string;
  paymentId: string;
  orderId: string;
  message: string;
}

const PRESET_AMOUNTS = [
  { value: "50", label: "₹50" },
  { value: "100", label: "₹100" },
  { value: "500", label: "₹500" },
  { value: "2000", label: "₹2k" },
] as const;

export default function DonateForm() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [sdkStatus, setSdkStatus] = useState<SdkStatus>("loading");
  const sdkStatusRef = useRef<SdkStatus>("loading");
  const [processing, setProcessing] = useState(false);
  const [statusLabel, setStatusLabel] = useState("Donate via Razorpay");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showFallbackNotice, setShowFallbackNotice] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.Razorpay === "function") {
      sdkStatusRef.current = "ready";
      setSdkStatus("ready");
    }
  }, []);

  const updateSdkStatus = (next: SdkStatus) => {
    sdkStatusRef.current = next;
    setSdkStatus(next);
  };

  const waitForRazorpaySdk = async (timeoutMs = 5000): Promise<boolean> => {
    if (typeof window !== "undefined" && typeof window.Razorpay === "function") {
      updateSdkStatus("ready");
      return true;
    }
    if (sdkStatusRef.current === "error") {
      return false;
    }

    const start = Date.now();
    return new Promise((resolve) => {
      const interval = window.setInterval(() => {
        if (typeof window.Razorpay === "function") {
          window.clearInterval(interval);
          updateSdkStatus("ready");
          resolve(true);
          return;
        }
        if (sdkStatusRef.current === "error" || Date.now() - start >= timeoutMs) {
          window.clearInterval(interval);
          resolve(false);
        }
      }, 100);
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setShowFallbackNotice(false);

    const trimmedName = fullName.trim();
    const trimmedMobile = mobile.trim();
    const trimmedEmail = email.trim();
    const trimmedAmount = amount.trim();
    const parsedAmount = Number(trimmedAmount);

    if (!trimmedName) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(trimmedMobile)) {
      setErrorMessage("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (
      !trimmedAmount ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount < 1 ||
      parsedAmount > 10000000
    ) {
      setErrorMessage(
        "Please enter a valid donation amount between ₹1 and ₹1,00,00,000."
      );
      return;
    }

    setProcessing(true);
    setStatusLabel(
      sdkStatusRef.current === "loading"
        ? "Loading Gateway..."
        : "Processing..."
    );

    const sdkReady = await waitForRazorpaySdk(5000);
    if (!sdkReady || typeof window.Razorpay !== "function") {
      setProcessing(false);
      setStatusLabel("Donate via Razorpay");
      if (sdkStatusRef.current === "error") {
        setShowFallbackNotice(true);
        setErrorMessage(
          "Razorpay checkout script could not be loaded. Please donate using the Direct Bank Transfer or UPI QR Code on this page."
        );
      } else {
        setErrorMessage(
          "Payment gateway is still initializing. Please try again in a moment, or use Bank Transfer / UPI."
        );
      }
      return;
    }

    setStatusLabel("Processing...");

    try {
      const orderResponse = await apiFetch<{
        success: boolean;
        order?: RazorpayOrder;
        message?: string;
      }>("/api/payment/create-order", {
        method: "POST",
        body: JSON.stringify({ amount: parsedAmount }),
      });

      if (!orderResponse.success || !orderResponse.order) {
        throw new Error(
          orderResponse.message || "Order creation failed on server."
        );
      }

      const RazorpayCtor = window.Razorpay;
      if (!RazorpayCtor) {
        throw new Error("Razorpay checkout is unavailable.");
      }

      const rzp = new RazorpayCtor({
        key: RAZORPAY_KEY_ID,
        amount: orderResponse.order.amount,
        currency: "INR",
        name: "ASP Parivaar",
        description: "Donation for a Cause",
        order_id: orderResponse.order.id,
        handler: async (response: RazorpayPaymentResponse) => {
          setProcessing(true);
          setStatusLabel("Verifying...");

          try {
            const verifyResponse = await apiFetch<{
              success: boolean;
              message?: string;
              donation?: DonationRecord;
            }>("/api/payment/verify", {
              method: "POST",
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                donationData: {
                  fullName: trimmedName,
                  mobile: trimmedMobile,
                  email: trimmedEmail,
                  amount: parsedAmount,
                },
              }),
            });

            if (verifyResponse.success) {
              setReceipt({
                verified: true,
                name: trimmedName,
                amount: String(parsedAmount),
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                message: `Your donation of ₹${parsedAmount} was successful.`,
              });
            } else {
              setReceipt({
                verified: false,
                name: trimmedName,
                amount: String(parsedAmount),
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
                message:
                  verifyResponse.message ||
                  "We could not confirm payment verification on the server. Please keep your Payment ID and contact support.",
              });
            }
          } catch (verifyErr) {
            const verifyMsg =
              verifyErr instanceof Error
                ? verifyErr.message
                : "Unable to verify payment with the server.";
            setReceipt({
              verified: false,
              name: trimmedName,
              amount: String(parsedAmount),
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id,
              message: `${verifyMsg} Please save your Payment ID below and contact support so we can confirm your receipt.`,
            });
          } finally {
            setProcessing(false);
            setStatusLabel("Donate via Razorpay");
          }
        },
        prefill: {
          name: trimmedName,
          contact: trimmedMobile,
          email: trimmedEmail,
        },
        theme: { color: "#16a34a" },
        modal: {
          ondismiss: () => {
            setProcessing(false);
            setStatusLabel("Donate via Razorpay");
          },
        },
      });

      rzp.on("payment.failed", (failure) => {
        const desc =
          failure?.error?.description ||
          failure?.error?.reason ||
          "Your payment could not be completed. No funds were captured.";
        setProcessing(false);
        setStatusLabel("Donate via Razorpay");
        setErrorMessage(`Payment failed: ${desc}`);
      });

      rzp.open();
    } catch (err) {
      setProcessing(false);
      setStatusLabel("Donate via Razorpay");
      if (err instanceof ApiError) {
        const isConnectivity =
          err.isNetworkError || err.isTimeout || err.status >= 500;
        setShowFallbackNotice(isConnectivity);
        setErrorMessage(err.message);
      } else if (err instanceof Error) {
        setShowFallbackNotice(true);
        setErrorMessage(err.message);
      } else {
        setShowFallbackNotice(true);
        setErrorMessage(
          "Unable to reach the automated payment server. You can donate using the Bank Transfer details or UPI QR Code."
        );
      }
    }
  };

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => updateSdkStatus("ready")}
        onError={() => updateSdkStatus("error")}
      />

      <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-green-600 h-fit">
        {receipt ? (
          <div className="text-center py-8 fade-in">
            {receipt.verified ? (
              <i
                className="fas fa-check-circle text-green-500 text-6xl mb-4"
                aria-hidden="true"
              />
            ) : (
              <i
                className="fas fa-exclamation-triangle text-amber-500 text-6xl mb-4"
                aria-hidden="true"
              />
            )}
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {receipt.verified
                ? `Thank You, ${receipt.name}!`
                : "Payment Verification Issue"}
            </h2>
            <p className="text-gray-600 mb-6">{receipt.message}</p>

            <div className="bg-gray-100 p-4 rounded-lg mb-6 text-left text-sm font-mono text-gray-700 space-y-1 break-all">
              <p>
                <strong>Payment ID:</strong> {receipt.paymentId || "-"}
              </p>
              {receipt.orderId && (
                <p>
                  <strong>Order ID:</strong> {receipt.orderId}
                </p>
              )}
              <p>
                <strong>Amount:</strong> ₹{receipt.amount}
              </p>
            </div>

            {!receipt.verified && (
              <p className="text-xs text-gray-500 mb-6">
                Support:{" "}
                <a
                  href={CONTACT_INFO.emailHref}
                  className="underline font-semibold"
                >
                  {CONTACT_INFO.email}
                </a>{" "}
                |{" "}
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>
            )}

            <div className="flex flex-wrap gap-4 justify-center">
              <button
                type="button"
                onClick={() => window.print()}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg transition"
              >
                <i className="fas fa-print mr-2" aria-hidden="true" />
                Print Receipt
              </button>
              <Link
                href="/"
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition"
              >
                Done
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i
                className="fas fa-credit-card text-green-600"
                aria-hidden="true"
              />{" "}
              Donate Online
            </h2>

            <div>
              <label
                htmlFor="fullName"
                className="block font-bold text-gray-700 mb-1"
              >
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <label
                htmlFor="mobile"
                className="block font-bold text-gray-700 mb-1"
              >
                Mobile Number
              </label>
              <input
                type="tel"
                id="mobile"
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="10-digit mobile number"
                title="Please enter a valid 10-digit Indian mobile number"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block font-bold text-gray-700 mb-1"
              >
                Email (Optional)
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="amount"
                className="block font-bold text-gray-700 mb-2"
              >
                Amount (₹)
              </label>
              <div className="grid grid-cols-4 gap-2 mb-3">
                {PRESET_AMOUNTS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setAmount(preset.value)}
                    className={`border p-2 rounded-lg transition font-medium ${
                      amount === preset.value
                        ? "bg-green-50 border-green-600 text-green-700 font-bold"
                        : "border-gray-300 hover:bg-green-50 hover:border-green-500"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-500 font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  id="amount"
                  min={1}
                  step={1}
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  className="w-full p-3 pl-8 border border-green-200 rounded-lg text-lg font-bold text-green-700 focus:ring-2 focus:ring-green-500 outline-none"
                  placeholder="Custom Amount"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full bg-green-700 text-white font-semibold py-3.5 rounded-lg text-base hover:bg-green-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {processing ? (
                <>
                  <i
                    className="fas fa-spinner fa-spin mr-2"
                    aria-hidden="true"
                  />
                  {statusLabel}
                </>
              ) : (
                statusLabel
              )}
            </button>

            {errorMessage && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 text-sm"
              >
                <p className="font-semibold">
                  <i
                    className="fas fa-exclamation-triangle mr-2"
                    aria-hidden="true"
                  />
                  {errorMessage}
                </p>
                {showFallbackNotice && (
                  <p className="mt-1 text-xs text-red-700">
                    You can also donate directly using the Bank Transfer details
                    or UPI QR Code on this page.
                  </p>
                )}
              </div>
            )}

            <p className="text-xs text-center text-gray-500 mt-2 flex items-center justify-center gap-1">
              <i className="fas fa-lock" aria-hidden="true" /> Secured by
              Razorpay.{" "}
              {sdkStatus === "error"
                ? "Gateway unavailable — Bank/UPI ready."
                : "100% Safe."}
            </p>
          </form>
        )}
      </div>
    </>
  );
}
