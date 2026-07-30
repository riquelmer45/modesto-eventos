import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Armchair, Table, WashingMachine, Sparkles } from "lucide-react"

const services = [
  {
    title: "Cadeiras de Plástico",
    description:
      "Cadeiras resistentes e confortáveis para todos os tipos de evento. Disponíveis em grandes quantidades.",
    icon: Armchair,
  },
  {
    title: "Mesas de Plástico",
    description:
      "Mesas redondas e retangulares para festas, confraternizações e eventos corporativos.",
    icon: Table,
  },
  {
    title: "Toalhas de Mesa",
    description:
      "Toalhas de mesa em diversas cores e tamanhos para compor a decoração do seu evento com elegância.",
    icon: WashingMachine,
  },
  {
    title: "Decorações",
    description:
      "Decorações completas para festas: temas infantis, casamentos, formaturas e eventos especiais.",
    icon: Sparkles,
  },
]

export function Services() {
  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <h2 className="font-heading text-2xl font-semibold tracking-[-0.01em] text-modesto-green md:text-3xl">
            Nossos Serviços
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[rgba(0,0,0,0.58)]">
            Oferecemos tudo que você precisa para realizar um evento inesquecível
            em Fortaleza e região.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="group border-0 shadow-[0_0_0.5px_rgba(0,0,0,0.14),0_1px_1px_rgba(0,0,0,0.24)] transition-shadow hover:shadow-[0_0_2px_rgba(0,0,0,0.14),0_4px_6px_rgba(0,0,0,0.24)]"
              >
                <CardHeader>
                  <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-modesto-cream text-modesto-green-light transition-colors group-hover:bg-modesto-green-light group-hover:text-white">
                    <Icon className="size-6" />
                  </div>
                  <CardTitle className="font-heading text-base font-semibold tracking-[-0.01em] text-[rgba(0,0,0,0.87)]">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-[rgba(0,0,0,0.58)]">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
