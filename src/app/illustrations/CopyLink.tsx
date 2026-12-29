"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

export default function CopyLink({ path }: { path: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  const url = SITE.url + path;
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <div className="min-w-0">
      <button type="button" className="min-h-11 px-2 font-semibold text-brand-strong hover:underline" onClick={copy}>
        <span aria-live="polite">{status === "copied" ? "Link copied ✓" : "Copy figure link"}</span>
      </button>
      {status === "manual" && (
        <label className="block text-sm">
          Select and copy this link
          <input readOnly value={url} onFocus={event => event.target.select()}
            className="block min-h-11 w-full rounded border border-edge bg-surface px-2" />
        </label>
      )}
    </div>
  );
}
