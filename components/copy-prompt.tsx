"use client";

import { Check, Wand2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Butonul mic care copiază promptul AI al unei imagini lipsă. */
export function CopyPrompt({ prompt, dark }: { prompt: string; dark?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      data-no-dust
      title={`Copiază promptul: ${prompt}`}
      aria-label="Copiază promptul pentru ilustrația AI"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(prompt);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.prompt("Copiază promptul:", prompt);
        }
      }}
      className={cn(
        "focus-ring inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.65rem] font-black tracking-[0.1em] uppercase backdrop-blur transition-transform hover:scale-105",
        dark ? "bg-aur text-noapte" : "bg-noapte/85 text-white",
      )}
    >
      {copied ? <Check aria-hidden="true" className="size-3.5" strokeWidth={3} /> : <Wand2 aria-hidden="true" className="size-3.5" />}
      {copied ? "Copiat!" : "Prompt"}
    </button>
  );
}
