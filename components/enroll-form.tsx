"use client";

import { Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Licu } from "@/components/characters/licu";
import { site, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const PROGRAMS = ["Grădiniță (2–6 ani)", "After-School (6–11 ani)", "Încă nu știu, vreau să aflu"] as const;
const SLOTS = ["Dimineața (09–12)", "După-amiaza (14–17)", "Oricând, sunt flexibil"] as const;

/**
 * Formularul de vizită. Nu trimite nimic pe un server: compune un mesaj și îl
 * deschide în WhatsApp sau în aplicația de e-mail a părintelui, care îl trimite
 * el. Așa nu stocăm date personale pe site.
 */
export function EnrollForm() {
  const [program, setProgram] = useState<string>(PROGRAMS[0]);
  const [slot, setSlot] = useState<string>(SLOTS[0]);
  const [sent, setSent] = useState(false);

  const compose = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const lines = [
      "Bună ziua! Aș dori să programez o vizită la Licurici.",
      "",
      `Părinte: ${data.get("parinte") || "-"}`,
      `Telefon: ${data.get("telefon") || "-"}`,
      `Program: ${program}`,
      `Vârsta copilului: ${data.get("varsta") || "-"}`,
      `Când aș putea veni: ${slot}`,
    ];
    const note = String(data.get("mesaj") || "").trim();
    if (note) lines.push("", note);
    return lines.join("\n");
  };

  const send = (form: HTMLFormElement, via: "whatsapp" | "email") => {
    if (!form.reportValidity()) return;
    const text = compose(form);
    const url =
      via === "whatsapp"
        ? whatsappHref(text)
        : `mailto:${site.email}?subject=${encodeURIComponent("Programare vizită Licurici")}&body=${encodeURIComponent(text)}`;
    window.open(url, via === "whatsapp" ? "_blank" : "_self");
    setSent(true);
  };

  return (
    <form
      className="card relative p-6 md:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        send(e.currentTarget, "whatsapp");
      }}
    >
      <h2 className="type-h3 text-noapte">Programează o vizită</h2>
      <p className="mt-2 text-cerneala/70">Completează câteva rânduri și îți răspundem în aceeași zi lucrătoare.</p>

      <fieldset className="mt-7">
        <legend className="type-label text-violet">Pentru ce program?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {PROGRAMS.map((p) => (
            <Chip key={p} name="program" checked={program === p} onChange={() => setProgram(p)}>
              {p}
            </Chip>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-extrabold">Numele tău</span>
          <input name="parinte" required autoComplete="name" className="input" placeholder="ex. Ana Popescu" />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-extrabold">Telefon</span>
          <input name="telefon" required type="tel" autoComplete="tel" inputMode="tel" className="input" placeholder="07xx xxx xxx" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block font-extrabold">Vârsta copilului</span>
          <select name="varsta" required className="input" defaultValue="">
            <option value="" disabled>
              Alege vârsta
            </option>
            {["2 ani", "3 ani", "4 ani", "5 ani", "6 ani", "7–8 ani", "9–11 ani"].map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="type-label text-violet">Când ți-ar fi comod să vii?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SLOTS.map((s) => (
            <Chip key={s} name="slot" checked={slot === s} onChange={() => setSlot(s)}>
              {s}
            </Chip>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block">
        <span className="mb-1.5 block font-extrabold">Ceva ce ar trebui să știm? (opțional)</span>
        <textarea name="mesaj" rows={3} className="input" placeholder="Alergii, întrebări, cum îl cheamă pe cel mic…" />
      </label>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="submit" className="btn btn-aur">
          <MessageCircle aria-hidden="true" className="size-5" />
          Trimite pe WhatsApp
        </button>
        <button type="button" className="btn btn-alb" onClick={(e) => send(e.currentTarget.form!, "email")}>
          <Mail aria-hidden="true" className="size-5" />
          Trimite pe e-mail
        </button>
      </div>
      <p className="mt-4 text-sm text-cerneala/55">
        Mesajul se deschide în WhatsApp sau în aplicația ta de e-mail, iar tu îl trimiți. Site-ul nu păstrează datele tale.
      </p>

      <div aria-live="polite">
        {sent ? (
          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-menta-soft p-4 font-bold text-noapte">
            <Licu className="w-14 shrink-0" uid="form-licu" />
            Mulțumim! Licu a dus mesajul. Te sunăm curând să stabilim ziua vizitei.
          </div>
        ) : null}
      </div>
    </form>
  );
}

function Chip({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: () => void; children: React.ReactNode }) {
  return (
    <label
      className={cn(
        "cursor-pointer rounded-full border-2 px-4 py-2 font-extrabold transition-all has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-aur",
        checked ? "scale-105 border-violet bg-violet text-white shadow-[0_8px_20px_-8px_var(--violet)]" : "border-linie bg-white hover:border-lavanda",
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  );
}
