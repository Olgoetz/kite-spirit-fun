import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Bitte gib deinen Namen an" })
    .max(100, { message: "Bitte maximal 100 Zeichen" }),

  email: z
    .string()
    .email({ message: "Bitte gib eine gültige Email-Adresse an" }),

  message: z
    .string()
    .min(10, {
      message: "Bitte gib eine Nachricht mit mindestens 10 Zeichen ein",
    })
    .max(5000, { message: "Bitte maximal 5000 Zeichen" }),
});

// Extract the TypeScript type from the schema
export type ContactFormData = z.infer<typeof contactFormSchema>;
