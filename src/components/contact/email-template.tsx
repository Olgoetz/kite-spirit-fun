import * as React from "react";

import { Html, Head, Body, Container, Tailwind } from "@react-email/components";
import type { ContactFormData } from "./validations";

export default function ContactFormEmailTemplate({
  name,
  email,
  message,
}: ContactFormData) {
  return (
    <Html>
      <Tailwind>
        {/* Required: Tailwind puts styles it can't inline (e.g. space-y-4) here. */}
        <Head />
        <Body className="bg-wite my-auto mx-auto">
          <Container className="font-sans border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] w-[650px]">
            <h1 className="text-2xl">Neue Anfrage von {name}</h1>
            <div className="mt-8 space-y-4">
              <p className="">Name : {name} </p>

              <p className="">Email-Adresse: {email} </p>
              <p className="">Nachricht : {message} </p>
            </div>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
