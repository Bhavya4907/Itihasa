"use client";

import { useState } from "react";

export function RecordCitation({ title, permanentId }: { title: string; permanentId: string }) {
  const [message, setMessage] = useState("");
  const href = "/id/" + encodeURIComponent(permanentId);

  async function copyCitation() {
    const url = new URL(href, window.location.origin);
    try {
      await navigator.clipboard.writeText(title + ". " + permanentId + ". " + url.href);
      setMessage("Citation copied.");
    } catch {
      setMessage(title + ". " + permanentId + ". " + url.href);
    }
  }

  return (
    <div className="space-y-2 text-sm">
      <a href={href} className="underline">Permanent record {permanentId}</a>
      <button type="button" className="ml-3 border px-2 py-1" onClick={copyCitation}>Copy record citation</button>
      <p aria-live="polite" className="break-words">{message}</p>
    </div>
  );
}
