"use client";

import { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { submitContactForm } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactFormValues } from "@/lib/contact";

type ResultState = { status: "success" } | { status: "error"; message: string } | undefined;

const inputClass =
  "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

const labelClass = "mb-1.5 block text-sm font-medium text-foreground";
const errorClass = "mt-1.5 text-xs font-medium text-destructive";

export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<ResultState>(undefined);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = handleSubmit((values) => {
    const formData = new FormData();
    formData.set("name", values.name);
    formData.set("email", values.email);
    formData.set("subject", values.subject);
    formData.set("message", values.message);
    formData.set("website", values.website ?? "");

    startTransition(async () => {
      const response = await submitContactForm(formData);
      if (response.status === "success") {
        reset();
      }
      setResult(response);
    });
  });

  if (result?.status === "success") {
    return (
      <div className="gcerf-glass rounded-[1.5rem] p-8 text-center" role="status">
        <CircleCheck className="mx-auto size-10 text-orange-600" aria-hidden="true" />
        <h2 className="mt-4 text-lg font-bold text-foreground">Message received</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thank you for reaching out to the Global Climate and Environmental Resilience Foundation. We will respond by email.
        </p>
        <Button
          variant="outline"
          className="mt-6 rounded-lg"
          onClick={() => setResult(undefined)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="gcerf-glass rounded-[1.5rem] p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Full name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            className={inputClass}
            aria-invalid={errors.name ? true : undefined}
            {...register("name")}
          />
          {errors.name ? <p className={errorClass}>{errors.name.message}</p> : null}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={errors.email ? true : undefined}
            {...register("email")}
          />
          {errors.email ? <p className={errorClass}>{errors.email.message}</p> : null}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-subject" className={labelClass}>
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          className={inputClass}
          aria-invalid={errors.subject ? true : undefined}
          {...register("subject")}
        />
        {errors.subject ? <p className={errorClass}>{errors.subject.message}</p> : null}
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          rows={6}
          className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          aria-invalid={errors.message ? true : undefined}
          {...register("message")}
        />
        {errors.message ? <p className={errorClass}>{errors.message.message}</p> : null}
      </div>
      <div className="absolute left-[-9999px] top-auto" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {result?.status === "error" ? (
            <span className="font-semibold text-destructive">{result.message}</span>
          ) : (
            "We usually respond within a few working days."
          )}
        </p>
        <Button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-orange-500 px-5 text-white hover:bg-orange-400 disabled:opacity-60"
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          Send message
        </Button>
      </div>
    </form>
  );
}
