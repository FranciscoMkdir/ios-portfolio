"use client";

import { useState } from "react";

const EMAIL = "franciscojdelgadog@gmail.com";

export default function EmailLink() {
  const [copied, setCopied] = useState(false);

  async function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    // En dispositivos táctiles (iPhone, iPad, Android) dejamos que abra la app de correo
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    // En computadora: copiar al portapapeles
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    } catch {
      // Si falla el portapapeles, intenta abrir el cliente de correo
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <a
      href={`mailto:${EMAIL}`}
      onClick={handleClick}
      className="font-semibold text-white underline decoration-white/0 underline-offset-4 transition hover:decoration-white"    >
      {copied ? "copied!" : "email"}
    </a>
  );
}
