"use client";
import { useState } from "react";

export type FormKind = "contact" | "volunteer" | "newsletter";
type State = { status: "idle" | "sending" | "ok" | "error"; message: string };

/** Shared submit logic for all forms. POSTs JSON to /api/forms and surfaces the server's message. */
export function useFormSubmit(kind: FormKind) {
  const [state, setState] = useState<State>({ status: "idle", message: "" });
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending", message: "" });
    try {
      const res = await fetch("/api/forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, ...data }) });
      const json = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) { setState({ status: "ok", message: json.message ?? "Thank you!" }); form.reset(); }
      else setState({ status: "error", message: json.message ?? "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", message: "Network error. Please check your connection and try again." });
    }
  }
  return { ...state, submit };
}
