import type { Metadata } from "next";
import DonateForm from "@/components/DonateForm";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Ajeevan Samarpan Parivaar through online Razorpay donations, direct Bank of Maharashtra transfer, or UPI.",
};

export default function DonatePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex-grow w-full">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Make a Contribution
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
          &ldquo;Your donation helps us Feed Hungry Children, Provide Free
          Education, and Keep India Clean and Green.&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DonateForm />

        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <h2 className="text-2xl font-bold text-blue-900 mb-6 border-b border-slate-200 pb-3 flex items-center gap-2.5">
            <i className="fas fa-university text-xl" aria-hidden="true" /> Direct
            Bank Transfer
          </h2>

          <div className="space-y-4 text-gray-700 text-base md:text-lg">
            <div>
              <span className="font-semibold block text-xs text-blue-700 mb-0.5">
                Account Name
              </span>
              Ajeevan Samarpan Parivaar
            </div>
            <div>
              <span className="font-semibold block text-xs text-blue-700 mb-0.5">
                Account Number
              </span>
              <span className="font-mono text-xl md:text-2xl font-bold tracking-wide text-gray-900 tabular-nums">
                60522963631
              </span>
            </div>
            <div>
              <span className="font-semibold block text-xs text-blue-700 mb-1">
                IFSC Code
              </span>
              <span className="font-mono text-lg md:text-xl font-bold bg-white px-2.5 py-1 rounded-md border border-slate-200 inline-block text-gray-900">
                MAHB0001249
              </span>
            </div>
            <div>
              <span className="font-semibold block text-xs text-blue-700 mb-0.5">
                Bank Name
              </span>
              Bank of Maharashtra
            </div>
            <div>
              <span className="font-semibold block text-xs text-blue-700 mb-0.5">
                Account Type
              </span>
              Saving Account
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center bg-white p-6 rounded-xl border border-slate-200">
            <p className="text-xs font-semibold text-gray-500 mb-3">
              Scan to pay via UPI
            </p>
            <img
              src="/images/qrcode.png"
              alt="Scan & Pay UPI QR Code"
              className="w-48 h-48 object-contain border border-gray-200 p-2 rounded-lg"
            />
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500 font-medium">UPI ID</p>
              <p className="font-mono font-bold text-green-700 text-base select-all">
                lq6y0o68gbhe@mahb
              </p>
            </div>
            <a
              href="upi://pay?pa=lq6y0o68gbhe@mahb&pn=AJEEVAN%20SAMARPAN%20PAR&mc=7392&cu=INR"
              className="mt-3 md:hidden inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-5 rounded-lg text-sm transition-colors"
            >
              <i className="fas fa-mobile-alt" aria-hidden="true" /> Pay via
              UPI App
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
