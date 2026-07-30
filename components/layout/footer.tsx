import Image from "next/image"
import { MapPin, Phone, Mail, Clock, Camera } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-modesto-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt="Modesto Eventos"
                width={36}
                height={36}
                className="size-9 rounded-lg object-contain"
              />
              <span className="font-heading text-lg font-semibold tracking-[-0.01em]">
                Modesto Eventos
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              Aluguel de cadeiras, mesas, toalhas e decorações para eventos em
              Fortaleza e região metropolitana. Transforme seu evento em um
              momento inesquecível.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-[-0.01em]">
              Navegação
            </h3>
            <ul className="space-y-2">
              {[
                { href: "#hero", label: "Início" },
                { href: "#services", label: "Serviços" },
                { href: "#about", label: "Sobre" },
                { href: "#contact", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-[-0.01em]">
              Serviços
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Cadeiras de plástico</li>
              <li>Mesas de plástico</li>
              <li>Toalhas de mesa</li>
              <li>Decorações para eventos</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-[-0.01em]">
              Contato
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-modesto-gold" />
                <span>Fortaleza, Ceará, Brasil</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-modesto-gold" />
                <a
                  href="https://wa.me/5585991658242"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  (85) 99165-8242
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-modesto-gold" />
                <a
                  href="mailto:contato@modestoeventos.com.br"
                  className="transition-colors hover:text-white"
                >
                  contato@modestoeventos.com.br
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Camera className="size-4 shrink-0 text-modesto-gold" />
                <a
                  href="https://instagram.com/modesto_eventos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  @modesto_eventos
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 size-4 shrink-0 text-modesto-gold" />
                <span>Seg–Sáb: 8h–18h</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/50">
          &copy; {new Date().getFullYear()} Modesto Eventos. Todos os direitos
          reservados.
        </div>
      </div>
    </footer>
  )
}
