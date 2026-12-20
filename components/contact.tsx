"use client";

import React, { useEffect, useState } from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const { ref } = useSectionInView("Contact");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [startedAt, setStartedAt] = useState(0);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus("sending");
    setErrorMessage("");

    try {
      const result = await sendEmail(formData);

      if ("error" in result && result.error) {
        setStatus("error");
        setErrorMessage(result.error);
        toast.error(result.error);
        return;
      }

      form.reset();
      setStartedAt(Date.now());
      setStatus("success");
      toast.success("Email sent successfully!");
    } catch {
      const message =
        "Something went wrong. Please try again or email me directly.";
      setStatus("error");
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      id="contact"
      ref={ref}
      className="mb-20 w-[min(100%,38rem)] scroll-mt-28 text-center sm:mb-28"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <SectionHeading>Contact me</SectionHeading>

      <p className="-mt-6 text-gray-700 dark:text-white/80">
        Please contact me at{" "}
        <a className="underline" href="mailto:abdelruhman.abas@gmail.com">
          abdelruhman.abas@gmail.com
        </a>{" "}
        or through this form.
      </p>

      <form
        className="relative mt-10 flex flex-col text-left"
        onSubmit={handleSubmit}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <input type="hidden" name="startedAt" value={startedAt} />

        <label
          htmlFor="senderEmail"
          className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white/70"
        >
          Your email
        </label>
        <input
          id="senderEmail"
          className="h-14 rounded-lg px-4 text-gray-900 transition-all borderBlack dark:bg-white dark:bg-opacity-80 dark:outline-none dark:focus:bg-opacity-100"
          name="senderEmail"
          type="email"
          autoComplete="email"
          required
          maxLength={500}
          placeholder="you@example.com"
          aria-describedby="email-hint"
        />
        <p
          id="email-hint"
          className="mt-1 text-xs text-gray-500 dark:text-white/50"
        >
          I&apos;ll only use this to reply to you.
        </p>

        <label
          htmlFor="message"
          className="mb-1.5 mt-4 block text-sm font-medium text-gray-700 dark:text-white/70"
        >
          Your message
        </label>
        <textarea
          id="message"
          className="h-52 rounded-lg p-4 text-gray-900 transition-all borderBlack dark:bg-white dark:bg-opacity-80 dark:outline-none dark:focus:bg-opacity-100"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          placeholder="What would you like to talk about?"
        />

        <div className="mt-3">
          <SubmitBtn isSubmitting={isSubmitting} />
        </div>
      </form>

      {status === "success" && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
        >
          Thanks for reaching out! Your message was sent.
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300"
        >
          {errorMessage}
        </p>
      )}
    </motion.section>
  );
}
