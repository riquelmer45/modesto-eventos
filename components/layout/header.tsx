"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#hero", label: "Início" },
  { href: "#services", label: "Serviços" },
  { href: "#about", label: "Sobre" },
  { href: "#contact", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_2px_2px_rgba(0,0,0,0.06),0_0_2px_rgba(0,0,0,0.07)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6 lg:px-10">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt="Modesto Eventos"
            width={100}
            height={100}
            className="size-38 rounded-lg object-contain"
          />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[rgba(0,0,0,0.87)] transition-colors hover:text-modesto-green-light"
            >
              {link.label}
            </a>
          ))}
          <Button
            render={
              <a
                href="https://wa.me/5585991658242"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="rounded-full bg-modesto-green-light px-4 py-1.5 text-sm font-semibold text-white transition-all duration-200 ease-in-out active:scale-95 hover:bg-modesto-green-light/90"
          >
            <Phone className="mr-1.5 size-4" />
            Fale Conosco
          </Button>
        </nav>

        <button
          className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-modesto-cream md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white md:hidden">
          <div className="flex flex-col gap-2 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[rgba(0,0,0,0.87)] transition-colors hover:bg-modesto-cream"
              >
                {link.label}
              </a>
            ))}
            <Button
              render={
                <a
                  href="https://wa.me/5585991658242"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                />
              }
              className="mt-2 rounded-full bg-modesto-green-light px-4 py-1.5 text-sm font-semibold text-white transition-all duration-200 ease-in-out active:scale-95"
            >
              <Phone className="mr-1.5 size-4" />
              Fale Conosco
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
