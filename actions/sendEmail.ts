"use server";

import React from "react";
import { Resend } from "resend";
import { validateString, getErrorMessage } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

const resend = new Resend(process.env.RESEND_API_KEY);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const sendEmail = async (formData: FormData) => {
  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");
  const honeypot = formData.get("company");
  const startedAt = Number(formData.get("startedAt") ?? 0);

  // Spam protection: a hidden field only bots fill, plus a minimum time on the form.
  if (honeypot) {
    return {
      error: "Something went wrong. Please try again.",
    };
  }

  if (startedAt && Date.now() - startedAt < 3000) {
    return {
      error: "Please take a moment to write your message, then try again.",
    };
  }

  // Server-side validation
  if (
    !validateString(senderEmail, 500) ||
    !emailPattern.test(senderEmail.trim())
  ) {
    return {
      error: "Please enter a valid email address.",
    };
  }

  if (!validateString(message, 5000) || message.trim().length < 10) {
    return {
      error: "Please write a message of at least 10 characters.",
    };
  }

  const cleanEmail = senderEmail.trim();
  const cleanMessage = message.trim();

  let data;
  try {
    data = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: "abdelruhman.abas@gmail.com",
      subject: "Message from contact form",
      reply_to: cleanEmail,
      react: React.createElement(ContactFormEmail, {
        message: cleanMessage,
        senderEmail: cleanEmail,
      }),
    });
  } catch (error: unknown) {
    return {
      error: getErrorMessage(error),
    };
  }

  return {
    data,
  };
};
