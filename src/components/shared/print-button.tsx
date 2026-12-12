"use client";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintButton({ label = "Download / Print as PDF" }: { label?: string }) {
  return <Button type="button" variant="gold" onClick={() => window.print()} className="no-print"><Printer className="h-4 w-4" aria-hidden />{label}</Button>;
}
