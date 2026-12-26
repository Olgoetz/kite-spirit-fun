import { defineAction, ActionError } from "astro:actions";
import {
  RESEND_FROM_EMAIL,
  RESEND_TO_EMAIL_BOOKING,
  RESEND_TO_EMAIL_EVENT,
} from "astro:env/server";
import { resend } from "@/lib/resend";
import { checkSpam } from "@/lib/spam";
import { bookingFormSchema } from "@/components/booking/validations";
import { BookingEmailTemplate } from "@/components/booking/email-template";
import { contactFormSchema } from "@/components/contact/validations";
import ContactFormEmailTemplate from "@/components/contact/email-template";

// Runs the honeypot / fill-time / rate-limit checks. Returns true when the
// submission should be silently dropped (a bot); throws when rate-limited.
function isSpam(formData: FormData, form: string, ip: string): boolean {
  const spam = checkSpam(formData, form, ip);
  if (spam === "rate-limited") {
    throw new ActionError({
      code: "TOO_MANY_REQUESTS",
      message: "Too many requests",
    });
  }
  return spam === "bot";
}

export const server = {
  sendBookingInquiry: defineAction({
    accept: "form",
    handler: async (formData, context) => {
      if (isSpam(formData, "booking", context.clientAddress)) return;

      const parsed = bookingFormSchema.safeParse(Object.fromEntries(formData));
      if (!parsed.success) {
        console.log("Validation error:", parsed.error);
        throw new ActionError({ code: "BAD_REQUEST", message: "Invalid form data" });
      }
      const input = parsed.data;

      const { error } = await resend.emails.send({
        from: `M. Suessbauer <${RESEND_FROM_EMAIL}>`,
        to: [RESEND_TO_EMAIL_BOOKING],
        cc: RESEND_TO_EMAIL_EVENT,
        replyTo: RESEND_TO_EMAIL_EVENT,
        subject: "Move-Spirit-Fun 2027 Ocean Edition: Neue Buchungsanfrage",
        react: await BookingEmailTemplate({
          name: input.name,
          email: input.email,
          numberOfPersons: input.numberOfPersons,
          packageName: input.packageName,
          message: input.message,
        }),
      });
      if (error) {
        console.error("Error sending email", error);
        throw new ActionError({ code: "INTERNAL_SERVER_ERROR", message: "Error sending email" });
      }
    },
  }),

  sendContactMessage: defineAction({
    accept: "form",
    handler: async (formData, context) => {
      if (isSpam(formData, "contact", context.clientAddress)) return;

      const parsed = contactFormSchema.safeParse(Object.fromEntries(formData));
      if (!parsed.success) {
        console.log("Validation error:", parsed.error);
        throw new ActionError({ code: "BAD_REQUEST", message: "Invalid form data" });
      }
      const input = parsed.data;

      const { error } = await resend.emails.send({
        from: `M. Suessbauer <${RESEND_FROM_EMAIL}>`,
        to: [RESEND_TO_EMAIL_EVENT],
        replyTo: RESEND_TO_EMAIL_EVENT,
        subject:
          "Move-Spirit-Fun 2027 Ocean Edition: Anfrage über das Kontaktformular",
        react: ContactFormEmailTemplate({
          name: input.name,
          email: input.email,
          message: input.message,
        }),
      });
      if (error) {
        console.error("Error sending email", error);
        throw new ActionError({ code: "INTERNAL_SERVER_ERROR", message: "Error sending email" });
      }
    },
  }),
};
