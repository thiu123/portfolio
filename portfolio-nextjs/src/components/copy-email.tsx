"use client";

import { copyEmail } from "@/lib/site";

export function CopyEmail() {
  return (
    <button
      type="button"
      className="button"
      onClick={() => copyEmail({ success: "Email address copied", failure: "Couldn’t copy. Here is the address:" })}
    >
      Copy email
    </button>
  );
}
