"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/data";

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy email address");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel("Copied to clipboard");
    } catch {
      setLabel("Copy failed: use the address above");
    }
    setTimeout(() => setLabel("Copy email address"), 2400);
  };
  return <button className="btn p" type="button" onClick={copy} aria-live="polite">{label}</button>;
}
