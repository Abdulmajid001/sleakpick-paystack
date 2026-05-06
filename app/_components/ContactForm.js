"use client";
import { useActionState } from "react";
import { submitContactForm } from "../_lib/actions";

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, {
    success: false,
    message: "",
  });

  return (
    // <form className="space-y-8">
    <div className="bg-brand-green text-brand-light p-12 flex flex-col justify-center rounded-lg">
      <form action={formAction} className="space-y-8">
        {/* Inputs */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-[1.3rem] text-brand-light">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Oyinkansola Abiola"
              required
              className="rounded-xl border border-gray-700 bg-brand-light p-3 text-[1.4rem] text-brand-dark"
            />
          </div>

          {/* WhatsApp */}
          <div className="flex flex-col gap-2">
            <label htmlFor="number" className="text-[1.3rem] text-brand-light">
              Mobile Number
            </label>
            <input
              id="number"
              name="number"
              placeholder="e.g 08076454432"
              type="tel"
              className="rounded-xl border border-gray-700 bg-brand-light p-3 text-[1.4rem] text-brand-dark"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[1.3rem] text-brand-light">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="oyinkansolaabiola@gmail.com"
              required
              className="rounded-xl border border-gray-700 bg-brand-light p-3 text-[1.4rem] text-brand-dark"
            />
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-2">
            <label htmlFor="subject" className="text-[1.3rem] text-brand-light">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Message Title"
              required
              className="rounded-xl border border-gray-700 bg-brand-light p-3 text-[1.4rem] text-brand-dark"
            />
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-[1.3rem] text-brand-light">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Feel free to talk to us, we'd love to hear from you..."
            required
            rows={5}
            className="w-full rounded-xl border border-gray-700 bg-brand-light p-3 text-[1.4rem] text-brand-dark"
          />
        </div>
        <button
          // disabled={isSubmitting}
          className="bg-brand-light text-brand-green inline-block text-2xl rounded-full border-2 font-semibold focus:bg-stone-300 focus:text-stone-800 focus:outline-none focus:ring focus:ring-stone-200 focus:ring-offset-2 px-4 py-3 md:px-6 md:py-3.5 cursor-pointer"
        >
          {isPending ? "Sending Message..." : "Send message"}
        </button>

        {/* Feedback message */}
        {state.success && (
          <p
            className={`text-[1.3rem] ${
              state.success ? "text-green-600" : "text-red-600"
            }`}
          >
            {state.message}
          </p>
        )}

        {!state.success && (
          <p className={`text-[1.3rem] text-red-600`}>{state.message}</p>
        )}
      </form>
    </div>
  );
}
