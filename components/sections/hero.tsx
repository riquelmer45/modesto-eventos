import { Button } from "@/components/ui/button"
import { Phone, ChevronDown } from "lucide-react"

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

        <div className="flex-1">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl bg-modesto-ceramic md:mx-0">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 p-8">
                {[
                  { label: "Cadeiras", icon: "💺" },
                  { label: "Mesas", icon: "🪑" },
                  { label: "Toalhas", icon: "✨" },
                  { label: "Decoração", icon: "🎉" },
                  { label: "Festas", icon: "🎊" },
                  { label: "Eventos", icon: "🥳" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex aspect-square flex-col items-center justify-center rounded-xl bg-white p-3 shadow-[0_0_0.5px_rgba(0,0,0,0.14),0_1px_1px_rgba(0,0,0,0.24)]"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="mt-1 text-[10px] font-medium text-[rgba(0,0,0,0.58)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
