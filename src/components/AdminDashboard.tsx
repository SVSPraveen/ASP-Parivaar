"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import type {
  ApiResponse,
  ContactRecord,
  DonationRecord,
  VolunteerRecord,
} from "@/lib/types";

type AdminTab = "donations" | "volunteers" | "messages";

interface TabCounts {
  donations: number | null;
  volunteers: number | null;
  messages: number | null;
}

const SESSION_KEY = "admin_pin";

function formatDateSafe(value: string | undefined): string {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "-";
  return parsed.toLocaleDateString();
}

function getEndpointForTab(tab: AdminTab): string {
  switch (tab) {
    case "donations":
      return "/api/donations/history";
    case "volunteers":
      return "/api/volunteer/all";
    case "messages":
      return "/api/contact/all";
  }
}

export default function AdminDashboard() {
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [verifyingSession, setVerifyingSession] = useState(true);
  const [pinInput, setPinInput] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>("donations");
  const [counts, setCounts] = useState<TabCounts>({
    donations: null,
    volunteers: null,
    messages: null,
  });

  const [donations, setDonations] = useState<DonationRecord[]>([]);
  const [volunteers, setVolunteers] = useState<VolunteerRecord[]>([]);
  const [messages, setMessages] = useState<ContactRecord[]>([]);
  const [tabLoading, setTabLoading] = useState(false);
  const [tabError, setTabError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const requestSeqRef = useRef(0);

  const buildHeaders = (pin: string): HeadersInit => ({
    "x-admin-pin": pin,
    Authorization: `Bearer ${pin}`,
  });

  const handleUnauthorized = useCallback((reason: string) => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore storage errors
    }
    setAuthenticatedPin(null);
    setCounts({ donations: null, volunteers: null, messages: null });
    setLoginError(reason);
  }, []);

  const fetchAllCounts = useCallback(
    async (pin: string) => {
      try {
        const [donRes, volRes, msgRes] = await Promise.all([
          apiFetch<ApiResponse<DonationRecord[]>>("/api/donations/history", {
            headers: buildHeaders(pin),
          }),
          apiFetch<ApiResponse<VolunteerRecord[]>>("/api/volunteer/all", {
            headers: buildHeaders(pin),
          }),
          apiFetch<ApiResponse<ContactRecord[]>>("/api/contact/all", {
            headers: buildHeaders(pin),
          }),
        ]);

        const donList = Array.isArray(donRes.data) ? donRes.data : [];
        const volList = Array.isArray(volRes.data) ? volRes.data : [];
        const msgList = Array.isArray(msgRes.data) ? msgRes.data : [];

        setDonations(donList);
        setVolunteers(volList);
        setMessages(msgList);
        setCounts({
          donations: donList.length,
          volunteers: volList.length,
          messages: msgList.length,
        });
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
          handleUnauthorized("Session expired. Please log in again.");
        }
      }
    },
    [handleUnauthorized]
  );

  const loadTab = useCallback(
    async (tab: AdminTab, pin: string) => {
      setActiveTab(tab);
      setTabError(null);
      setTabLoading(true);

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;
      const seqId = ++requestSeqRef.current;

      try {
        const res = await apiFetch<ApiResponse<unknown[]>>(
          getEndpointForTab(tab),
          {
            headers: buildHeaders(pin),
            signal: controller.signal,
          }
        );

        if (seqId !== requestSeqRef.current) return;

        const records = Array.isArray(res.data) ? res.data : [];
        if (tab === "donations") {
          setDonations(records as DonationRecord[]);
          setCounts((prev) => ({ ...prev, donations: records.length }));
        } else if (tab === "volunteers") {
          setVolunteers(records as VolunteerRecord[]);
          setCounts((prev) => ({ ...prev, volunteers: records.length }));
        } else {
          setMessages(records as ContactRecord[]);
          setCounts((prev) => ({ ...prev, messages: records.length }));
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        if (seqId !== requestSeqRef.current) return;

        if (err instanceof ApiError && err.status === 401) {
          handleUnauthorized("Session expired. Please log in again.");
          return;
        }

        const msg =
          err instanceof Error
            ? err.message
            : "Unable to reach backend server.";
        setTabError(msg);
      } finally {
        if (seqId === requestSeqRef.current) {
          setTabLoading(false);
        }
      }
    },
    [handleUnauthorized]
  );

  // Verify saved PIN with backend BEFORE revealing dashboard
  useEffect(() => {
    let cancelled = false;

    async function verifySavedSession() {
      let savedPin: string | null = null;
      try {
        savedPin = sessionStorage.getItem(SESSION_KEY);
      } catch {
        savedPin = null;
      }

      if (!savedPin) {
        if (!cancelled) setVerifyingSession(false);
        return;
      }

      try {
        const res = await apiFetch<ApiResponse<DonationRecord[]>>(
          "/api/donations/history",
          {
            headers: buildHeaders(savedPin),
          }
        );

        if (cancelled) return;
        const donList = Array.isArray(res.data) ? res.data : [];
        setDonations(donList);
        setCounts((prev) => ({ ...prev, donations: donList.length }));
        setAuthenticatedPin(savedPin);
        setLoginError(null);
        void fetchAllCounts(savedPin);
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiError && err.status === 401) {
          try {
            sessionStorage.removeItem(SESSION_KEY);
          } catch {
            // ignore
          }
          setLoginError("Saved session expired. Please enter PIN again.");
        } else if (err instanceof ApiError && err.isNetworkError) {
          setLoginError(
            "Unable to reach backend server. Please ensure the backend is running."
          );
        } else {
          setLoginError(
            err instanceof Error
              ? err.message
              : "Unable to verify admin session."
          );
        }
      } finally {
        if (!cancelled) setVerifyingSession(false);
      }
    }

    void verifySavedSession();

    return () => {
      cancelled = true;
      abortControllerRef.current?.abort();
    };
  }, [fetchAllCounts]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanPin = pinInput.trim();

    if (!cleanPin) {
      setLoginError("Please enter PIN");
      return;
    }

    setLoginLoading(true);
    setLoginError(null);

    try {
      const res = await apiFetch<ApiResponse<DonationRecord[]>>(
        "/api/donations/history",
        {
          headers: buildHeaders(cleanPin),
        }
      );

      try {
        sessionStorage.setItem(SESSION_KEY, cleanPin);
      } catch {
        // ignore storage errors
      }

      const donList = Array.isArray(res.data) ? res.data : [];
      setDonations(donList);
      setCounts((prev) => ({ ...prev, donations: donList.length }));
      setAuthenticatedPin(cleanPin);
      setPinInput("");
      void fetchAllCounts(cleanPin);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) {
          setLoginError("Incorrect PIN");
        } else if (err.isNetworkError) {
          setLoginError("Unable to reach backend server");
        } else {
          setLoginError(err.message);
        }
      } else {
        setLoginError("Unable to reach backend server");
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    abortControllerRef.current?.abort();
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setAuthenticatedPin(null);
    setDonations([]);
    setVolunteers([]);
    setMessages([]);
    setCounts({ donations: null, volunteers: null, messages: null });
    setPinInput("");
    setLoginError(null);
  };

  if (!authenticatedPin) {
    return (
      <div className="min-h-[calc(100vh-5rem)] bg-gray-900 flex items-center justify-center px-4 py-12 flex-grow">
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm text-center">
          <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-lock text-gray-600 text-2xl" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold mb-2 text-gray-900">
            Admin Access
          </h1>
          <p className="text-gray-500 mb-6 text-sm">
            {verifyingSession
              ? "Verifying existing session..."
              : "Enter security PIN to continue"}
          </p>

          <form onSubmit={handleLogin}>
            <label htmlFor="pin" className="sr-only">
              Security PIN
            </label>
            <input
              type="password"
              id="pin"
              value={pinInput}
              disabled={verifyingSession || loginLoading}
              onChange={(event) => {
                setPinInput(event.target.value);
                setLoginError(null);
              }}
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 text-center text-2xl tracking-widest focus:ring-2 focus:ring-gray-800 outline-none"
              placeholder="••••"
              autoComplete="current-password"
            />

            <button
              type="submit"
              disabled={verifyingSession || loginLoading}
              className="w-full bg-gray-900 hover:bg-black disabled:opacity-60 text-white font-bold py-3 rounded-lg transition cursor-pointer"
            >
              {verifyingSession
                ? "Verifying..."
                : loginLoading
                ? "Checking PIN..."
                : "Unlock Dashboard"}
            </button>
          </form>

          {loginError && (
            <p role="alert" className="text-red-600 text-sm mt-4 font-bold">
              {loginError}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-[calc(100vh-5rem)] flex-grow">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="ASP Parivaar Logo"
              className="h-8 w-auto"
            />
            <h1 className="font-bold text-lg text-gray-900">Admin Dashboard</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer"
          >
            <i className="fas fa-sign-out-alt mr-2" aria-hidden="true" />{" "}
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 border-l-4 border-l-green-600 shadow-sm">
            <p className="text-xs font-semibold text-gray-500">
              Total Donations
            </p>
            <h2
              className="text-2xl font-bold text-gray-900 mt-1 tabular-nums"
              id="stat-donations"
            >
              {counts.donations === null ? "-" : counts.donations}
            </h2>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 border-l-4 border-l-blue-600 shadow-sm">
            <p className="text-xs font-semibold text-gray-500">
              Volunteers
            </p>
            <h2
              className="text-2xl font-bold text-gray-900 mt-1 tabular-nums"
              id="stat-volunteers"
            >
              {counts.volunteers === null ? "-" : counts.volunteers}
            </h2>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 border-l-4 border-l-amber-500 shadow-sm">
            <p className="text-xs font-semibold text-gray-500">
              Messages
            </p>
            <h2
              className="text-2xl font-bold text-gray-900 mt-1 tabular-nums"
              id="stat-messages"
            >
              {counts.messages === null ? "-" : counts.messages}
            </h2>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden min-h-[500px]">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {(
              [
                { id: "donations", label: "Donations" },
                { id: "volunteers", label: "Volunteers" },
                { id: "messages", label: "Messages" },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => void loadTab(tab.id, authenticatedPin)}
                  className={
                    isActive
                      ? "flex-1 py-4 px-6 font-semibold text-sm border-b-2 border-green-700 bg-green-50 text-green-800 transition-colors whitespace-nowrap cursor-pointer"
                      : "flex-1 py-4 px-6 font-medium text-sm border-b-2 border-transparent hover:bg-gray-50 text-gray-600 transition-colors whitespace-nowrap cursor-pointer"
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            {tabLoading ? (
              <div className="p-12 text-center text-gray-400">
                <i
                  className="fas fa-circle-notch fa-spin text-3xl mb-4"
                  aria-hidden="true"
                />
                <br />
                Fetching latest records...
              </div>
            ) : tabError ? (
              <div
                role="alert"
                className="p-12 text-center text-red-500 font-bold"
              >
                <i
                  className="fas fa-exclamation-triangle mb-2"
                  aria-hidden="true"
                />
                <br />
                {tabError}
              </div>
            ) : activeTab === "donations" ? (
              donations.length === 0 ? (
                <div className="p-12 text-center text-gray-400">
                  No records found.
                </div>
              ) : (
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-bold tracking-wider">
                    <tr>
                      <th className="p-5">Date</th>
                      <th className="p-5">Donor</th>
                      <th className="p-5">Amount</th>
                      <th className="p-5">Source</th>
                      <th className="p-5">Status</th>
                      <th className="p-5">Txn ID</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {donations.map((row) => {
                      const statusColor =
                        row.paymentStatus === "Verified"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800";
                      return (
                        <tr key={row.id} className="hover:bg-gray-50 transition">
                          <td className="p-5 text-sm text-gray-500">
                            {formatDateSafe(row.date)}
                          </td>
                          <td className="p-5 font-bold text-gray-800">
                            {row.fullName || "-"}
                          </td>
                          <td className="p-5 font-bold text-green-600">
                            ₹{row.amount || 0}
                          </td>
                          <td className="p-5 text-sm text-gray-500">
                            {row.source || "-"}
                          </td>
                          <td className="p-5">
                            <span
                              className={`px-2 py-1 rounded text-xs font-bold ${statusColor}`}
                            >
                              {row.paymentStatus || "Pending"}
                            </span>
                          </td>
                          <td className="p-5 text-xs font-mono text-gray-400">
                            {row.transactionId || "-"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )
            ) : activeTab === "volunteers" ? (
              volunteers.length === 0 ? (
                <div className="p-12 text-center text-gray-400">
                  No records found.
                </div>
              ) : (
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-bold tracking-wider">
                    <tr>
                      <th className="p-5">Name</th>
                      <th className="p-5">Mobile</th>
                      <th className="p-5">Email</th>
                      <th className="p-5">City</th>
                      <th className="p-5">Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {volunteers.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-50 transition">
                        <td className="p-5 font-bold text-gray-800">
                          {row.fullName || "-"}
                        </td>
                        <td className="p-5 text-gray-600">
                          {row.mobile || "-"}
                        </td>
                        <td className="p-5 text-gray-500 text-sm">
                          {row.email || "-"}
                        </td>
                        <td className="p-5 text-gray-600">
                          {row.address || "-"}
                        </td>
                        <td
                          className="p-5 text-sm text-gray-500 max-w-xs truncate"
                          title={row.message || ""}
                        >
                          {row.message || "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            ) : messages.length === 0 ? (
              <div className="p-12 text-center text-gray-400">
                No records found.
              </div>
            ) : (
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-bold tracking-wider">
                  <tr>
                    <th className="p-5">Name</th>
                    <th className="p-5">Email</th>
                    <th className="p-5">Subject</th>
                    <th className="p-5">Message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {messages.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50 transition">
                      <td className="p-5 font-bold text-gray-800">
                        {row.fullName || "-"}
                      </td>
                      <td className="p-5 text-blue-600 text-sm">
                        {row.email || "-"}
                      </td>
                      <td className="p-5 text-gray-800 font-medium">
                        {row.subject || "-"}
                      </td>
                      <td
                        className="p-5 text-sm text-gray-500 max-w-xs truncate"
                        title={row.message || ""}
                      >
                        {row.message || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
