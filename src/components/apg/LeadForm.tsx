"use client";

import { useActionState, useEffect, useId } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { submitLead, type LeadState, type LeadType } from "@/app/actions";
import type { Dictionary } from "@/content";
import { localePath, type Locale } from "@/i18n";
import { easeOut } from "../Reveal";

const initial: LeadState = { status: "idle", message: "" };

// Same in every language
const driversNeededOptions = ["1 – 5", "6 – 10", "11 – 25", "26+"].map((v) => ({ value: v, label: v }));

const inputClass =
  "h-12 w-full rounded-[10px] border-[1.5px] border-line-input bg-white px-3.5 text-[15px] text-navy placeholder:text-placeholder transition-colors focus:border-blue focus:outline-none focus:shadow-[0_0_0_3px_rgba(21,87,230,0.15)] aria-invalid:border-[#d92d20]";

type FieldProps = {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  options?: { value: string; label: string }[];
  state: LeadState;
  // The form appears twice on the home page (hero and bottom), so ids need a per-form prefix
  idPrefix: string;
};

function Field({ name, label, placeholder, type = "text", autoComplete, options, state, idPrefix }: FieldProps) {
  const error = state.errors?.[name];
  const id = `${idPrefix}-${name}`;
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-semibold text-label">
        {label}
      </label>
      {options ? (
        <div className="relative">
          <select
            id={id}
            name={name}
            defaultValue={state.values?.[name] ?? ""}
            className={`${inputClass} appearance-none pr-9 invalid:text-placeholder`}
            required
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((o) => (
              <option key={o.value} value={o.value} className="text-navy">
                {o.label}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 12 12"
            className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
          >
            <path d="M2 4l4 4 4-4" fill="none" stroke="#8a95ae" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          defaultValue={state.values?.[name]}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClass}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="text-[12.5px] text-[#d92d20]">
          {error}
        </p>
      )}
    </div>
  );
}

type LeadFormProps = {
  lang: Locale;
  t: Dictionary["cta"]["form"];
  // The tab is kept in Cta so the section heading can follow it
  type: LeadType;
  setType: (type: LeadType) => void;
};

export function LeadForm({ lang, t, type, setType }: LeadFormProps) {
  const f = t.fields;
  const uid = useId();
  const [state, formAction, pending] = useActionState(submitLead, initial);

  // "#apply" links open the driver tab, "#get-started" the carrier tab (also when arriving from another page)
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === "#apply") setType("driver");
      if (window.location.hash === "#get-started") setType("carrier");
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [setType]);

  const done = state.status === "success";

  return (
    <div className="relative flex w-full flex-col rounded-[18px] bg-white p-4 min-[360px]:p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-9 lg:w-[516px] lg:shrink-0">
      <h3 className="text-[20px] leading-tight font-bold tracking-[-0.02em] text-navy sm:text-[24px]">{t.title}</h3>
      <p className="mt-1.5 text-[15px] text-muted">{t.lead}</p>

      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
            role="status"
            className="mt-8 flex flex-col items-start gap-3 pb-2"
          >
            <span className="grid size-12 place-items-center rounded-full bg-pill">
              <svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M16.6667 5L7.5 14.1667L3.33333 10" stroke="#1557E6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="text-lg font-bold text-navy">{t.done}</p>
            <p className="text-[15px] leading-[1.6] text-muted">{state.message}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            action={formAction}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-6 flex flex-col"
          >
            <div role="tablist" aria-label={t.tabsLabel} className="flex rounded-[10px] bg-tab p-1">
              {(
                [
                  ["carrier", t.tabCarrier],
                  ["driver", t.tabDriver],
                ] as const
              ).map(([value, label]) => {
                const active = type === value;
                return (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setType(value)}
                    // Below 375px the tabs size to their labels (instead of half each) and drop to 13px under 360px,
                    // so "I'm hiring drivers" stays on one line down to 320px. From 375px up they are equal halves.
                    className={`relative flex-auto rounded-lg px-1 py-[11px] text-[13px] font-bold whitespace-nowrap transition-colors min-[360px]:text-sm min-[375px]:flex-1 ${
                      active ? "text-navy" : "text-muted hover:text-navy"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${uid}-tab`}
                        className="absolute inset-0 rounded-lg bg-white shadow-[0_2px_6px_rgba(11,27,63,0.1)]"
                        transition={{ duration: 0.3, ease: easeOut }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </button>
                );
              })}
            </div>
            <input type="hidden" name="type" value={type} />
            {/* replies in this language, and the lead email says which language the form was filled in */}
            <input type="hidden" name="lang" value={lang} />

            <div className="mt-5 flex flex-col gap-3.5">
              {type === "carrier" ? (
                <>
                  <Field name="company" {...f.company} autoComplete="organization" state={state} idPrefix={uid} />
                  <div className="flex flex-col gap-3.5 sm:flex-row sm:gap-3">
                    <Field name="usdot" {...f.usdot} state={state} idPrefix={uid} />
                    <Field name="driversNeeded" {...f.driversNeeded} options={driversNeededOptions} state={state} idPrefix={uid} />
                  </div>
                  <div className="flex flex-col gap-3.5 sm:flex-row sm:gap-3">
                    <Field name="phone" {...f.phone} type="tel" autoComplete="tel" state={state} idPrefix={uid} />
                    <Field name="email" {...f.workEmail} type="email" autoComplete="email" state={state} idPrefix={uid} />
                  </div>
                </>
              ) : (
                <>
                  <Field name="name" {...f.name} autoComplete="name" state={state} idPrefix={uid} />
                  <div className="flex flex-col gap-3.5 sm:flex-row sm:gap-3">
                    <Field name="phone" {...f.phone} type="tel" autoComplete="tel" state={state} idPrefix={uid} />
                    <Field name="experience" {...f.experience} state={state} idPrefix={uid} />
                  </div>
                  <Field name="trailer" {...f.trailer} state={state} idPrefix={uid} />
                  <Field name="email" {...f.email} type="email" autoComplete="email" state={state} idPrefix={uid} />
                </>
              )}
            </div>

            {/* Honeypot for bots */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <button
              type="submit"
              disabled={pending}
              // Phones: less side padding and 15px text so "Check My Carrier's Fit →" stays on one line down to 320px.
              // min-h (not a fixed height) so a very large text setting wraps into a taller button instead of clipping.
              className="btn-shine mt-[22px] inline-flex min-h-[52px] w-full items-center justify-center rounded-[10px] bg-amber px-4 py-2 text-center text-[15px] font-bold text-navy shadow-[0_8px_14px_rgba(245,165,36,0.35)] transition hover:-translate-y-px hover:bg-amber-hover disabled:cursor-wait disabled:opacity-70 sm:px-[26px] sm:text-base"
            >
              {pending ? t.sending : type === "carrier" ? t.submitCarrier : t.submitDriver}
            </button>
            {state.status === "error" && (
              <p role="alert" className="mt-3 text-center text-[13px] text-[#d92d20]">
                {state.message}
              </p>
            )}
            <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[12.5px] text-subtle">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              <span className="text-center">
                {t.privacy}{" "}
                {/* nowrap so "Privacy Policy" never splits across two lines on phones */}
                <Link href={localePath(lang, "/privacy")} className="whitespace-nowrap underline underline-offset-2 hover:text-body">
                  {t.privacyLink}
                </Link>
              </span>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
