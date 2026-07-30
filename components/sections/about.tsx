import { Button } from "@/components/ui/button"
import { Phone, Shield, Users, Star } from "lucide-react"

const stats = [
  { icon: Users, value: "+500", label: "Eventos Realizados" },
  { icon: Star, value: "+1000", label: "Clientes Satisfeitos" },
  { icon: Shield, value: "+10", label: "Anos de Experiência" },
]

export function About() {
  return (
    <section
      id="about"
      className="bg-modesto-dark py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-12">
          <div className="flex-1">
            <h2 className="font-heading text-2xl font-semibold tracking-[-0.01em] md:text-3xl">
              Sobre a Modesto Eventos
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
              Somos uma empresa especializada em aluguel de cadeiras, mesas,
              toalhas e decorações para eventos em Fortaleza e região
              metropolitana do Ceará. Nosso compromisso é oferecer produtos de
              qualidade e atendimento excepcional para que seu evento seja um
              sucesso.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-base">
              Trabalhamos com aniversários, casamentos, festas corporativas,
              eventos religiosos e todas as ocasiões especiais. Cada detalhe é
              pensado para transformar seu momento em uma experiência memorável.
            </p>
            <Button
              render={
                <a
                  href="https://wa.me/5585991658242"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-modesto-green-light transition-all duration-200 ease-in-out active:scale-95 hover:bg-white/90"
            >
              <Phone className="mr-1.5 size-4" />
              Fale Conosco
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
                >
                  <Icon className="mb-2 size-8 text-modesto-gold" />
                  <span className="font-heading text-2xl font-bold tracking-[-0.01em]">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-sm text-white/70">
                    {stat.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
