"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState } from "react";
import type { BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";
import {
  createReservationSchema,
  getReservationTimeSlots,
  type ReservationFormValues,
} from "@/lib/validation/reservation";

import { toTelHref } from "./contact";
import { visitCopy } from "./copy";

type SubmitStatus = "idle" | "success" | "error";

const fieldBase =
  "mt-1.5 w-full rounded-[var(--radius)] border border-line bg-bg px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent";

function describedBy(...ids: Array<string | false | undefined>) {
  const value = ids.filter(Boolean).join(" ");
  return value.length > 0 ? value : undefined;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-coral">
      {message}
    </p>
  );
}

export function ReservationForm({
  locale,
  privacyHref,
  note,
}: {
  locale: Locale;
  privacyHref: string;
  note: string;
}) {
  const copy = visitCopy[locale];
  const schema = useMemo(
    () => createReservationSchema({ messages: copy.form.errors }),
    [copy.form.errors],
  );
  const timeSlots = useMemo(() => getReservationTimeSlots(), []);

  const [status, setStatus] = useState<SubmitStatus>("idle");
  const startedAtInput = useRef<HTMLInputElement>(null);
  const successPanel = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      partySize: 2,
      notes: "",
      privacy: false,
      website: "",
    },
  });

  useEffect(() => {
    if (status === "idle" && startedAtInput.current) {
      startedAtInput.current.value = String(Date.now());
    }
  }, [status]);

  useEffect(() => {
    if (status === "success") successPanel.current?.focus();
  }, [status]);

  const onSubmit = async (
    values: ReservationFormValues,
    event?: BaseSyntheticEvent,
  ) => {
    setStatus("idle");

    const form = event?.target as HTMLFormElement | undefined;
    const renderedAt = form
      ? Number(new FormData(form).get("renderedAt") ?? 0)
      : 0;

    try {
      const response = await fetch("/api/reservation", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...values,
          notes: values.notes ?? "",
          renderedAt,
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
      } | null;

      if (!response.ok || !result?.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        ref={successPanel}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--radius)] border border-line bg-surface p-6 shadow-sm"
      >
        <h3 className="font-display text-xl font-bold">
          {copy.form.successTitle}
        </h3>
        <p className="mt-2 text-sm text-muted">{copy.form.successBody}</p>
        <p className="mt-3 text-xs text-muted">{copy.form.successNote}</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-5"
          onClick={() => setStatus("idle")}
        >
          {copy.form.another}
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius)] border border-line bg-surface p-5 shadow-sm sm:p-6">
      <h3 className="font-display text-xl font-bold">{copy.form.cardTitle}</h3>
      <p className="mt-1 text-sm text-muted">{note}</p>

      <form
        className="mt-5 grid gap-4 sm:grid-cols-2"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-busy={isSubmitting}
      >
        <div>
          <label htmlFor="reservation-name" className="text-sm font-medium">
            {copy.form.name}
          </label>
          <input
            id="reservation-name"
            type="text"
            autoComplete="name"
            className={cn(fieldBase, errors.name && "border-coral")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy(
              errors.name && "reservation-name-error",
            )}
            {...register("name")}
          />
          <FieldError
            id="reservation-name-error"
            message={errors.name?.message}
          />
        </div>

        <div>
          <label htmlFor="reservation-phone" className="text-sm font-medium">
            {copy.form.phone}
          </label>
          <input
            id="reservation-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={cn(fieldBase, errors.phone && "border-coral")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy(
              errors.phone && "reservation-phone-error",
            )}
            {...register("phone")}
          />
          <FieldError
            id="reservation-phone-error"
            message={errors.phone?.message}
          />
        </div>

        <div>
          <label htmlFor="reservation-email" className="text-sm font-medium">
            {copy.form.email}
          </label>
          <input
            id="reservation-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={cn(fieldBase, errors.email && "border-coral")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy(
              errors.email && "reservation-email-error",
            )}
            {...register("email")}
          />
          <FieldError
            id="reservation-email-error"
            message={errors.email?.message}
          />
        </div>

        <div>
          <label htmlFor="reservation-date" className="text-sm font-medium">
            {copy.form.date}
          </label>
          <input
            id="reservation-date"
            type="date"
            className={cn(fieldBase, errors.date && "border-coral")}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={describedBy(
              "reservation-date-hint",
              errors.date && "reservation-date-error",
            )}
            {...register("date")}
          />
          <p id="reservation-date-hint" className="mt-1 text-xs text-muted">
            {copy.form.dateHint}
          </p>
          <FieldError
            id="reservation-date-error"
            message={errors.date?.message}
          />
        </div>

        <div>
          <label htmlFor="reservation-time" className="text-sm font-medium">
            {copy.form.time}
          </label>
          <select
            id="reservation-time"
            className={cn(fieldBase, errors.time && "border-coral")}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={describedBy(
              "reservation-time-hint",
              errors.time && "reservation-time-error",
            )}
            {...register("time")}
          >
            <option value="">{copy.form.choose}</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          <p id="reservation-time-hint" className="mt-1 text-xs text-muted">
            {copy.form.timeHint}
          </p>
          <FieldError
            id="reservation-time-error"
            message={errors.time?.message}
          />
        </div>

        <div>
          <label htmlFor="reservation-party" className="text-sm font-medium">
            {copy.form.party}
          </label>
          <select
            id="reservation-party"
            className={cn(fieldBase, errors.partySize && "border-coral")}
            aria-invalid={Boolean(errors.partySize)}
            aria-describedby={describedBy(
              "reservation-party-hint",
              errors.partySize && "reservation-party-error",
            )}
            {...register("partySize", { valueAsNumber: true })}
          >
            {Array.from({ length: 12 }, (_, index) => index + 1).map(
              (partySize) => (
                <option key={partySize} value={partySize}>
                  {partySize}
                </option>
              ),
            )}
          </select>
          <p id="reservation-party-hint" className="mt-1 text-xs text-muted">
            {copy.form.partyHint}
          </p>
          <FieldError
            id="reservation-party-error"
            message={errors.partySize?.message}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reservation-notes" className="text-sm font-medium">
            {copy.form.notes}
          </label>
          <textarea
            id="reservation-notes"
            rows={3}
            maxLength={500}
            placeholder={copy.form.notesPlaceholder}
            className={cn(fieldBase, errors.notes && "border-coral")}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={describedBy(
              errors.notes && "reservation-notes-error",
            )}
            {...register("notes")}
          />
          <FieldError
            id="reservation-notes-error"
            message={errors.notes?.message}
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="reservation-privacy"
            className="flex items-start gap-3 text-xs leading-5 text-muted"
          >
            <input
              id="reservation-privacy"
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-[var(--accent)]"
              aria-invalid={Boolean(errors.privacy)}
              aria-describedby={describedBy(
                errors.privacy && "reservation-privacy-error",
              )}
              {...register("privacy")}
            />
            <span>
              {copy.form.privacyBefore}
              <a
                href={privacyHref}
                className="text-accent underline underline-offset-2"
              >
                {copy.form.privacyLink}
              </a>
              {copy.form.privacyAfter}
            </span>
          </label>
          <FieldError
            id="reservation-privacy-error"
            message={errors.privacy?.message}
          />
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="reservation-website">Website</label>
          <input
            id="reservation-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <input ref={startedAtInput} type="hidden" name="renderedAt" />

        {status === "error" ? (
          <div
            role="alert"
            className="rounded-[var(--radius)] border border-coral/50 bg-coral/10 p-4 text-sm sm:col-span-2"
          >
            <p className="font-semibold text-ink">{copy.form.errorTitle}</p>
            <p className="mt-1 text-muted">{copy.form.errorBody}</p>
            <p className="mt-3 text-xs font-semibold tracking-[0.08em] text-muted uppercase">
              {copy.form.callTitle}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone}
                  href={toTelHref(phone)}
                  className="text-accent underline underline-offset-2"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>
        ) : null}

        <Button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="w-full sm:col-span-2"
        >
          {isSubmitting ? copy.form.submitting : copy.form.submit}
        </Button>
      </form>
    </div>
  );
}
