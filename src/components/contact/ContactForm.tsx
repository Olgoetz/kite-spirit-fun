import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "@radix-ui/react-label";
import { useRef, useState } from "react";
import { contactFormSchema, type ContactFormData } from "./validations";
import { z } from "zod";
import { actions } from "astro:actions";
import SpamFields from "../spamFields";
import { CheckCircle2Icon, X } from "lucide-react";

// The contact form (React island). The surrounding section is Contact.astro.
export default function ContactForm() {
  const fromRef = useRef<HTMLFormElement>(null);
  const [isPending, setIsPending] = useState(false);
  const [errors, setErrors] =
    useState<z.ZodFormattedError<ContactFormData> | null>(null);
  const [wasSuccessful, setWasSuccessful] = useState(false);
  const [failed, setHasFailed] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setErrors(null);

    const formData = new FormData(e.currentTarget);

    // Client-side validation
    const formDataObj = Object.fromEntries(formData);
    const validation = contactFormSchema.safeParse(formDataObj);

    if (!validation.success) {
      setErrors(validation.error.format());
      setHasFailed(true);
      setIsPending(false);
      await new Promise((resolve) => setTimeout(resolve, 3000));
      setHasFailed(false);
      return;
    }

    try {
      const { error } = await actions.sendContactMessage(formData);
      if (error) throw error;
      fromRef.current?.reset();
      setErrors(null);

      setWasSuccessful(true);
    } catch (error) {
      console.error("Error executing server action", error);
      setHasFailed(true);
      await new Promise((resolve) => setTimeout(resolve, 4000));
    } finally {
      setIsPending(false);
      await new Promise((resolve) => setTimeout(resolve, 4000));
      setWasSuccessful(false);
    }
  };

  return (
  <div className=" w-full h-full ">
    <form
      ref={fromRef}
      className="relative flex flex-col gap-4"
      onSubmit={handleSubmit}
    >
      <SpamFields />
      <Label htmlFor="name">Name</Label>
      <Input name="name" type="text" />
      {errors?.name && (
        <p className="text-red-500 text-sm">{errors.name._errors[0]}</p>
      )}
      <Label htmlFor="email">Email</Label>
      <Input name="email" type="text" />
      {errors?.email && (
        <p className="text-red-500 text-sm">
          {errors.email._errors[0]}
        </p>
      )}
      <Label htmlFor="message">Nachricht</Label>
      <Textarea name="message" rows={10} />
      {errors?.message && (
        <p className="text-red-500 text-sm">
          {errors.message._errors[0]}
        </p>
      )}
      <Button
        variant={"outline"}
        className="w-full cursor-pointer hover:bg-pink-500 hover:text-white"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Sende..." : "Abschicken"}
      </Button>
    </form>
    {wasSuccessful && (
      <div className="flex items-center justify-between mt-4 gap-3 border border-green-500 p-4 rounded-lg bg-green-50">
        <CheckCircle2Icon className="size-8 text-green-500" />
        <p className="text-green-500">
          Vielen Dank für deine Nachricht! Wir werden uns so schnell wie
          möglich bei dir melden.
        </p>
      </div>
    )}
    {failed && (
      <div className="flex items-center justify-between mt-4 gap-3 border border-red-500 p-4 rounded-lg bg-green-50">
        <X className="size-8 text-red-500" />
        <p className="text-red-500">
          Ein Fehler ist aufgetreten. Bitte versuche es jetzt oder
          später erneut."
        </p>
      </div>
    )}
    <div className="text-sm mt-4">
      <p>
        Deine Angaben werden ausschließlich zur Beantwortung Deiner
        Frage genutzt. Weitere Informationen findest Du in den{" "}
        <a
          className="text-pink-500"
          href="/datenschutz"
          target="_blank"
        >
          Datenschutzhinweisen.
        </a>
      </p>
    </div>
  </div>
  );
}
