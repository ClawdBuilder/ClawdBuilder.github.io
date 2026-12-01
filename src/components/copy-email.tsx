"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { person } from "@/lib/content";

export function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <span className="copy-control">
      <button type="button" className="chip-btn" onClick={copy}>
        {status === "copied" ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
        <span>{status === "copied" ? "Copied" : "Copy email"}</span>
      </button>
      <span className={status === "error" ? "copy-status" : "sr-only"} role="status">
        {status === "copied"
          ? "Email address copied to clipboard."
          : status === "error"
            ? "Copy unavailable. Use the email link instead."
            : ""}
      </span>
    </span>
  );
}
