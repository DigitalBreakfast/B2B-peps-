/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { X, ShieldAlert, Scale, ChevronDown, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "../context/ThemeContext";

export type LegalModalType = "disclaimer" | "terms" | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
  onSwitchType?: (type: "disclaimer" | "terms") => void;
}

const DISCLAIMER_SECTIONS = [
  {
    id: "disclaimer-sec-1",
    title: "Research Use Only",
    content: [
      "All products offered through the B2B Peps research catalogue are supplied for legitimate laboratory research and analytical purposes.",
      "They are not intended for human or veterinary administration, human or animal consumption, clinical use, diagnostic use, therapeutic use, or the diagnosis, treatment, mitigation, cure or prevention of disease.",
      "Products should be purchased and handled only by appropriately qualified or authorised persons and organisations for legitimate research purposes."
    ]
  },
  {
    id: "disclaimer-sec-2",
    title: "Website Information",
    content: [
      "Information on this website, including references to biological pathways, mechanisms, scientific studies and areas of investigation, is provided for general research and product-information purposes.",
      "It does not constitute medical advice, prescribing information, dosage or administration guidance, or a recommendation for use in humans or animals.",
      "References to research do not establish that a product is safe, effective or approved for any particular use."
    ]
  },
  {
    id: "disclaimer-sec-3",
    title: "Regulatory Responsibility",
    content: [
      "Laws governing peptides, research compounds and associated products vary by jurisdiction and may change over time.",
      "Customers are responsible for determining which requirements apply to their purchase, importation, possession, storage, handling, distribution and use of a product. This includes obtaining any licences, permits or other authorisations required for their activities. B2B Peps remains responsible for the obligations that apply to its own activities.",
      "The availability of a product through our website or sales team does not establish that it may lawfully be purchased, imported, distributed or used in a particular jurisdiction."
    ]
  },
  {
    id: "disclaimer-sec-4",
    title: "Customer Responsibility",
    content: [
      "By purchasing products from B2B Peps, the customer confirms that the products will be acquired and used for lawful purposes consistent with their stated research designation.",
      "Customers are responsible for appropriate handling, storage and research practices after supply. B2B Peps reserves the right to request information about an order and to refuse, suspend or cancel an order where it reasonably believes a product may be purchased for an unlawful, inappropriate or non-research purpose."
    ]
  },
  {
    id: "disclaimer-sec-5",
    title: "No Medical Relationship",
    content: [
      "Information provided by B2B Peps, its employees, representatives or agents does not establish a doctor-patient, veterinarian-client or other clinical relationship. Customers should not rely on information supplied by B2B Peps when making healthcare decisions."
    ]
  },
  {
    id: "disclaimer-sec-6",
    title: "Product Information",
    content: [
      "Product specifications, availability, packaging and supporting documentation may change. A certificate of analysis, test report or other batch-specific document applies only to the product or batch it identifies.",
      "Customers requiring particular specifications, documentation or testing should confirm these requirements with us before placing an order."
    ]
  }
];

const TERMS_SECTIONS = [
  {
    num: 1,
    id: "terms-sec-1",
    title: "1. About These Terms",
    paragraphs: [
      'These Terms & Conditions govern access to this website and the purchase of products and services from B2B Peps ("we", "us" or "our").',
      "By placing an order, requesting a quotation, accepting an invoice or otherwise purchasing products or services from us, you agree to these Terms & Conditions.",
      "Where separate written commercial terms have been agreed with a customer, those terms will take precedence to the extent that they conflict with these Terms & Conditions."
    ]
  },
  {
    num: 2,
    id: "terms-sec-2",
    title: "2. Business and Research Customers",
    paragraphs: [
      "Our products are supplied solely for legitimate research and laboratory purposes.",
      "By purchasing from us, you confirm that you have the authority and capacity to make the purchase and that you are responsible for determining whether the products are suitable and lawful for your intended research activities."
    ]
  },
  {
    num: 3,
    id: "terms-sec-3",
    title: "3. Research Use Only",
    paragraphs: [
      "Products offered through this research catalogue are supplied solely for laboratory research and analytical purposes and are subject to the B2B Peps Research Use & Legal Disclaimer.",
      "Customers must not administer these products to humans or animals, or market or supply them for clinical, diagnostic or therapeutic use."
    ]
  },
  {
    num: 4,
    id: "terms-sec-4",
    title: "4. Product Information",
    paragraphs: [
      "We aim to provide accurate product descriptions, specifications and supporting information. Product information may be updated or amended from time to time, and images on the website may be illustrative.",
      "Customers requiring particular specifications, documentation, testing standards, packaging or other characteristics must confirm those requirements with us before ordering."
    ]
  },
  {
    num: 5,
    id: "terms-sec-5",
    title: "5. Quotations and Orders",
    paragraphs: [
      "Quotations are subject to availability and remain valid for the period stated in the quotation.",
      "An enquiry, quotation or pro forma invoice does not necessarily constitute acceptance of an order. An order is considered accepted when we provide written confirmation, accept payment or otherwise confirm that the order is proceeding.",
      "We reserve the right to refuse or cancel an order where reasonably necessary, including where there are concerns about product availability, payment, regulatory compliance, shipping restrictions or intended use."
    ]
  },
  {
    num: 6,
    id: "terms-sec-6",
    title: "6. Pricing",
    paragraphs: [
      "Prices may vary according to product, quantity, destination, supply route and prevailing commercial conditions.",
      "Unless otherwise stated, quotations exclude taxes, customs duties, import charges and other governmental charges imposed by the destination jurisdiction. The customer is responsible for these charges unless expressly agreed otherwise in writing."
    ]
  },
  {
    num: 7,
    id: "terms-sec-7",
    title: "7. Payment",
    paragraphs: [
      "Payment must be made according to the terms stated in the relevant quotation, invoice or commercial agreement. Where prepayment is required, orders may be held until cleared payment has been received.",
      "Bank, payment-provider, currency-conversion and intermediary charges are the customer's responsibility unless otherwise agreed."
    ]
  },
  {
    num: 8,
    id: "terms-sec-8",
    title: "8. Shipping and Delivery",
    paragraphs: [
      "Delivery times are estimates unless expressly guaranteed in writing. International shipments may be affected by customs clearance, regulatory inspection, carrier delays, local import procedures and circumstances beyond our reasonable control.",
      "Customers are responsible for providing accurate shipping and recipient information. Where special storage or handling conditions apply, customers are responsible for ensuring suitable arrangements are available upon delivery."
    ]
  },
  {
    num: 9,
    id: "terms-sec-9",
    title: "9. Inspection and Acceptance",
    paragraphs: [
      "Customers must inspect delivered goods promptly upon receipt. Claims for shortages, damaged packaging or non-conforming items must be communicated in writing within seven business days of physical delivery.",
      "Failure to report discrepancies within this period constitutes acceptance of the shipment as delivered."
    ]
  },
  {
    num: 10,
    id: "terms-sec-10",
    title: "10. Title and Risk of Loss",
    paragraphs: [
      "Risk of loss or damage passes to the customer when the goods are handed to the shipping carrier or freight forwarder.",
      "Title to the products remains with B2B Peps until all associated invoice balances and applicable delivery fees have been paid in full."
    ]
  },
  {
    num: 11,
    id: "terms-sec-11",
    title: "11. Intellectual Property & Brand Protection",
    paragraphs: [
      "Trademarks, content, scientific documentation, graphics and technical materials on this website are the intellectual property of B2B Peps or its licensors.",
      "Unauthorised reproduction, commercial redistribution, scraping or framing of website materials without prior written consent is prohibited."
    ]
  },
  {
    num: 12,
    id: "terms-sec-12",
    title: "12. Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, B2B Peps shall not be liable for indirect, consequential, punitive or special damages, or for loss of research data, clinical trials, business profits or goodwill arising from the purchase, handling or use of supplied products.",
      "To the extent permitted by applicable law, our aggregate liability is limited to the net invoice amount paid by the customer for the specific product giving rise to the claim."
    ]
  },
  {
    num: 13,
    id: "terms-sec-13",
    title: "13. Indemnification & Compliance",
    paragraphs: [
      "The customer agrees to defend, indemnify and hold harmless B2B Peps, its officers, directors, employees and agents against claims, liabilities, penalties or legal fees resulting from improper handling, unauthorised non-research use or regulatory non-compliance on the customer's part."
    ]
  },
  {
    num: 14,
    id: "terms-sec-14",
    title: "14. Force Majeure",
    paragraphs: [
      "Neither party shall be held in breach of these terms for a failure or delay in performance caused by circumstances beyond its reasonable control, including natural disasters, war, embargoes, import or export bans, civil disturbances, strikes or transport disruption."
    ]
  },
  {
    num: 15,
    id: "terms-sec-15",
    title: "15. Severability and Modifications",
    paragraphs: [
      "If a court of competent jurisdiction finds any provision of these terms unenforceable or invalid, the remaining provisions shall continue in full force and effect.",
      "We reserve the right to revise these terms periodically. Continued use of the service or ordering following publication of revised terms constitutes acceptance of those terms."
    ]
  }
];

export default function LegalModal({ type, onClose, onSwitchType }: LegalModalProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const contentContainerRef = useRef<HTMLDivElement>(null);

  // Prevent background page from scrolling when modal is open
  useEffect(() => {
    if (!type) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [type, onClose]);

  // Reset scroll position when switching document type
  useEffect(() => {
    if (contentContainerRef.current) {
      contentContainerRef.current.scrollTop = 0;
    }
  }, [type]);

  if (!type) return null;

  const isDisclaimer = type === "disclaimer";
  const title = isDisclaimer ? "Research Use & Legal Disclaimer" : "Terms & Conditions";
  const subtitle = isDisclaimer
    ? "B2B Peps Research-Use Policy"
    : "Standard Commercial Procurement & Supply Terms";

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 lg:p-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        {/* Backdrop overlay with blur and dimming */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`relative z-10 w-full max-w-[860px] max-h-[90vh] flex flex-col rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden transition-colors duration-300 ${
            isDark
              ? "bg-[#0b101b] border-white/15 text-slate-200"
              : "bg-white border-slate-200 text-slate-800"
          }`}
        >
          {/* Sticky Header */}
          <header
            className={`shrink-0 px-4 sm:px-8 py-4 sm:py-6 border-b flex items-center justify-between gap-3 backdrop-blur-xl transition-colors ${
              isDark
                ? "bg-[#0b101b]/95 border-white/10"
                : "bg-white/95 border-slate-200"
            }`}
          >
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-500">
                {isDisclaimer ? (
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Scale className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="truncate">{isDisclaimer ? "Regulatory Standard" : "Governance Policy"}</span>
              </div>
              <h2
                id="legal-modal-title"
                className={`text-lg sm:text-2xl font-serif font-medium tracking-tight truncate ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {title}
              </h2>
              <p className="text-xs opacity-60 font-sans hidden sm:block">
                {subtitle}
              </p>
            </div>

            {/* Header Right Actions: Quick Switch Tabs & Close Button */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {onSwitchType && (
                <div
                  className={`flex items-center p-0.5 sm:p-1 rounded-xl border text-[11px] sm:text-xs font-medium ${
                    isDark
                      ? "bg-neutral-900/80 border-white/10"
                      : "bg-slate-100 border-slate-200"
                  }`}
                >
                  <button
                    onClick={() => onSwitchType("disclaimer")}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg transition-all cursor-pointer ${
                      isDisclaimer
                        ? isDark
                          ? "bg-emerald-500/20 text-emerald-300 shadow-xs font-bold"
                          : "bg-white text-teal-800 shadow-xs font-semibold"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    Disclaimer
                  </button>
                  <button
                    onClick={() => onSwitchType("terms")}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg transition-all cursor-pointer ${
                      !isDisclaimer
                        ? isDark
                          ? "bg-emerald-500/20 text-emerald-300 shadow-xs font-bold"
                          : "bg-white text-teal-800 shadow-xs font-semibold"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    Terms
                  </button>
                </div>
              )}

              {/* Prominent Close (✕) Button */}
              <button
                onClick={onClose}
                aria-label="Close legal modal"
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all cursor-pointer ${
                  isDark
                    ? "border-white/10 bg-neutral-900/80 text-slate-300 hover:text-white hover:border-emerald-500/40 hover:bg-neutral-800"
                    : "border-slate-300 bg-slate-100 text-slate-600 hover:text-slate-900 hover:border-teal-500/40 hover:bg-slate-200"
                }`}
                title="Close (Press Esc)"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Scrollable Content Body */}
          <div
            ref={contentContainerRef}
            className="flex-1 overflow-y-auto px-4 sm:px-10 py-6 sm:py-8 space-y-8 sm:space-y-10 focus:outline-none"
            tabIndex={0}
          >
            {isDisclaimer ? (
              <div className="space-y-10">
                {DISCLAIMER_SECTIONS.map((sec, idx) => (
                  <section key={sec.id} className="space-y-4">
                    <div className="flex items-baseline justify-between border-b pb-2 border-slate-200/40 dark:border-white/5">
                      <h3
                        className={`text-lg sm:text-xl font-sans font-semibold tracking-tight ${
                          isDark ? "text-slate-100" : "text-slate-900"
                        }`}
                      >
                        {sec.title}
                      </h3>
                      <span className="font-mono text-[11px] opacity-40">
                        § 0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-3 text-sm sm:text-base leading-relaxed opacity-90 font-sans">
                      {sec.content.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="space-y-10">
                {TERMS_SECTIONS.map((sec) => (
                  <section key={sec.id} className="space-y-4">
                    <div className="flex items-baseline justify-between border-b pb-2 border-slate-200/40 dark:border-white/5">
                      <h3
                        className={`text-lg sm:text-xl font-sans font-semibold tracking-tight ${
                          isDark ? "text-slate-100" : "text-slate-900"
                        }`}
                      >
                        {sec.title}
                      </h3>
                      <span className="font-mono text-[11px] opacity-40">
                        Sec {sec.num}
                      </span>
                    </div>

                    <div className="space-y-3 text-sm sm:text-base leading-relaxed opacity-90 font-sans">
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Modal Footer Bar */}
          <footer
            className={`shrink-0 px-6 sm:px-8 py-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-75 backdrop-blur-xl ${
              isDark
                ? "bg-[#0b101b]/95 border-white/10 text-slate-400"
                : "bg-white/95 border-slate-200 text-slate-600"
            }`}
          >
            <div>© 2026 B2B Peps. All rights reserved.</div>

            <div className="flex items-center gap-4">
              {onSwitchType && (
                <button
                  onClick={() => onSwitchType(isDisclaimer ? "terms" : "disclaimer")}
                  className={`hover:underline font-medium cursor-pointer ${
                    isDark ? "text-emerald-400" : "text-teal-700"
                  }`}
                >
                  Switch to {isDisclaimer ? "Terms & Conditions" : "Research Disclaimer"} →
                </button>
              )}
              <span className="opacity-40 hidden sm:inline">•</span>
              <span className="hidden sm:inline">Press Esc or click outside to close</span>
            </div>
          </footer>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
