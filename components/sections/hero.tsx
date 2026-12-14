import { Button } from "@/components/ui/button"
import {
  Phone,
  ChevronDown,
  Armchair,
  Table,
  Sparkles,
  Cake,
  Heart,
  Briefcase,
} from "lucide-react"

const highlights = [
  { label: "Cadeiras", icon: Armchair },
  { label: "Mesas", icon: Table },
  { label: "Decoração", icon: Sparkles },
  { label: "Aniversários", icon: Cake },
  { label: "Casamentos", icon: Heart },
  { label: "Corporativos", icon: Briefcase },
]

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center bg-modesto-cream pt-16"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-4 py-16 md:flex-row md:px-6 md:py-24 lg:px-10">
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-heading text-4xl font-semibold leading-tight tracking-[-0.01em] text-modesto-green md:text-5xl lg:text-6xl">
            O sucesso do seu evento
            <span className="block text-modesto-green-light">
              começa aqui!
            </span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[rgba(0,0,0,0.58)] md:text-lg md:leading-[1.75]">
            Alugamos mesas, cadeiras, toalhas e decorações com qualidade e
            pontualidade, menos preocupação para o seu evento.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:items-start">
            <Button
              render={
                <a
                  href="https://wa.me/5585991658242"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              className="rounded-full bg-modesto-green-light px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-in-out active:scale-95 hover:bg-modesto-green-light/90"
            >
              <Phone className="mr-1.5 size-4" />
              Solicitar Orçamento
            </Button>
            <Button
              render={<a href="#services" />}
              variant="outline"
              className="rounded-full border-[rgba(0,0,0,0.87)] px-6 py-2.5 text-sm font-semibold text-[rgba(0,0,0,0.87)] transition-all duration-200 ease-in-out active:scale-95"
            >
              Ver Serviços
              <ChevronDown className="ml-1.5 size-4" />
            </Button>
          </div>
        </div>

        <div className="w-full flex-1">
          <div className="mx-auto w-full max-w-md rounded-2xl bg-modesto-ceramic md:mx-0">
              <div className="grid w-full grid-cols-3 gap-3 p-6 sm:gap-4 sm:p-8">
                {highlights.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl bg-white p-3 shadow-[0_0_0.5px_rgba(0,0,0,0.14),0_1px_1px_rgba(0,0,0,0.24)]"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-modesto-cream text-modesto-green sm:size-12">
                      <Icon className="size-5 sm:size-6" strokeWidth={1.75} />
                    </span>
                    <span className="text-center text-[11px] font-medium text-[rgba(0,0,0,0.58)] sm:text-xs">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
          </div>
        </div>
      </div>
    </section>
  )
}
