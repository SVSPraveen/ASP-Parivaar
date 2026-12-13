"use client";

import { useEffect, useState } from "react";
import {
  FAQS,
  WORKSTATION_POLICIES,
  type PolicyItem,
} from "@/data/workstation";

export function WorkstationFaqAccordion() {
  const [openIds, setOpenIds] = useState<string[]>([FAQS[0].id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allOpen = openIds.length === FAQS.length;

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : FAQS.map((item) => item.id));
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={toggleAll}
          className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded px-2 py-1"
        >
          {allOpen ? "Collapse All FAQs" : "Expand All FAQs"}
        </button>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          const panelId = `faq-panel-${faq.id}`;
          const buttonId = `faq-button-${faq.id}`;

          return (
            <div
              key={faq.id}
              className={`rounded-xl border transition-colors ${
                isOpen
                  ? "border-emerald-300 bg-white"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500 rounded-xl"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                    aria-hidden="true"
                  >
                    <i
                      className={`fas ${isOpen ? "fa-minus" : "fa-plus"} text-xs`}
                    />
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="px-5 pb-5 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100"
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WorkstationPolicyLinks() {
  const [activePolicyId, setActivePolicyId] = useState<
    PolicyItem["id"] | null
  >(null);

  useEffect(() => {
    if (!activePolicyId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePolicyId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePolicyId]);

  const activePolicy = WORKSTATION_POLICIES.find(
    (p) => p.id === activePolicyId
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-3 gap-y-2 text-xs sm:text-sm text-slate-600">
        {WORKSTATION_POLICIES.map((policy, idx) => (
          <span key={policy.id} className="inline-flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActivePolicyId(policy.id)}
                className="hover:text-emerald-700 font-medium transition-colors underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-emerald-600 rounded px-1 py-0.5 cursor-pointer"
              >
                {policy.title}
              </button>
            {idx < WORKSTATION_POLICIES.length - 1 && (
              <span aria-hidden="true" className="text-slate-400">
                |
              </span>
            )}
          </span>
        ))}
      </div>

      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="workstation-policy-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          onClick={() => setActivePolicyId(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white text-slate-800 shadow-xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-slate-800">
              <div>
                <p className="text-xs font-medium text-emerald-400">
                  ASP Workstation Policy
                </p>
                <h4
                  id="workstation-policy-title"
                  className="text-lg sm:text-xl font-semibold"
                >
                  {activePolicy.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicyId(null)}
                aria-label="Close policy dialog"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                <i className="fas fa-times" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 pt-4 pb-2 border-b border-slate-100 flex flex-wrap gap-2">
              {WORKSTATION_POLICIES.map((policy) => {
                const isSelected = policy.id === activePolicy.id;
                return (
                  <button
                    key={policy.id}
                    type="button"
                    onClick={() => setActivePolicyId(policy.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-emerald-700 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {policy.title}
                  </button>
                );
              })}
            </div>

            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
              <p className="text-slate-700 font-medium leading-relaxed">
                {activePolicy.summary}
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {activePolicy.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <i
                      className="fas fa-check-circle text-emerald-600 mt-1 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 px-6 py-4 flex justify-end border-t border-slate-200">
              <button
                type="button"
                onClick={() => setActivePolicyId(null)}
                className="px-5 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
