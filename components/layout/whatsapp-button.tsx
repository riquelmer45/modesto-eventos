"use client"

import { Phone } from "lucide-react"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5585991658242"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-modesto-green-light text-white shadow-[0_0_6px_rgba(0,0,0,0.24),0_8px_12px_rgba(0,0,0,0.14)] transition-all duration-200 ease-in-out active:scale-95 active:shadow-[0_0_6px_rgba(0,0,0,0.24),0_8px_12px_rgba(0,0,0,0)]"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <Phone className="size-6 fill-white" />
      <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-modesto-gold text-[10px] font-bold text-white">
        !
      </span>
    </a>
  )
}
