"use client";
import { useEffect, useState } from "react";

// Hidden fields checked by checkSpam() in lib/spam.ts: a honeypot input that
// people never see (bots fill it in) and the time the form was shown.
// Names must match HONEYPOT_FIELD and STARTED_AT_FIELD there.
const SpamFields = () => {
  const [startedAt, setStartedAt] = useState("");

  useEffect(() => {
    setStartedAt(String(Date.now()));
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />
    </>
  );
};

export default SpamFields;
