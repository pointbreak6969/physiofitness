"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { submitContactForm, type ContactFormState } from "./actions";

const initialState: ContactFormState = { status: "idle" };

const fields = [
  { label: "Full name", type: "text", placeholder: "Your name", name: "name" },
  {
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    name: "email",
  },
  {
    label: "Mobile number",
    type: "tel",
    placeholder: "+977 98…",
    name: "mobile",
  },
  {
    label: "Subject",
    type: "text",
    placeholder: "Assessment, back pain, sports rehab",
    name: "subject",
  },
] as const;

export default function ContactForm() {
  const [state, action, isPending] = useActionState(
    submitContactForm,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      toast.success("Enquiry submitted. Our clinic team will contact you soon.");
      formRef.current?.reset();
    } else if (state.status === "error") {
      toast.error(
        state.message || "Could not submit your message. Please try again."
      );
    }
  }, [state]);

  return (
    <form ref={formRef} action={action} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {fields.map(({ label, type, placeholder, name }) => (
          <div key={name}>
            <label
              htmlFor={`contact-${name}`}
              className="block text-[13px] text-ink-secondary font-medium mb-1.5"
            >
              {label}
            </label>
            <input
              id={`contact-${name}`}
              type={type}
              name={name}
              placeholder={placeholder}
              required
              className="w-full h-11 bg-surface-page border border-line-hairline rounded-lg px-3.5 text-[14px] text-ink-primary placeholder:text-ink-muted outline-none focus:border-accent-blue focus:bg-surface-card focus:ring-2 focus:ring-accent-blue/15 transition-colors duration-150"
            />
          </div>
        ))}
        <div className="col-span-full">
          <label
            htmlFor="contact-message"
            className="block text-[13px] text-ink-secondary font-medium mb-1.5"
          >
            Message (optional)
          </label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Share your symptoms, preferred time, or any questions"
            rows={5}
            className="w-full bg-surface-page border border-line-hairline rounded-lg p-3.5 text-[14px] text-ink-primary placeholder:text-ink-muted outline-none focus:border-accent-blue focus:bg-surface-card focus:ring-2 focus:ring-accent-blue/15 transition-colors duration-150 resize-y"
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg px-5 h-11 text-[14px] font-medium transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/40"
        >
          {isPending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
