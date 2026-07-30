import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, MapPin, Mail, Clock, Send, Camera } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="bg-modesto-cream py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <h2 className="font-heading text-2xl font-semibold tracking-[-0.01em] text-modesto-green md:text-3xl">
            Entre em Contato
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[rgba(0,0,0,0.58)]">
            Solicite seu orçamento ou tire suas dúvidas. Respondemos rapidamente!
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-[0_0_0.5px_rgba(0,0,0,0.14),0_1px_1px_rgba(0,0,0,0.24)] md:p-8">
            <h3 className="mb-6 font-heading text-base font-semibold tracking-[-0.01em] text-[rgba(0,0,0,0.87)]">
              Envie sua mensagem
            </h3>
            <form className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[rgba(0,0,0,0.87)]">
                  Nome
                </label>
                <Input
                  placeholder="Seu nome completo"
                  className="h-10 rounded-lg border-input bg-white px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[rgba(0,0,0,0.87)]">
                  WhatsApp
                </label>
                <Input
                  placeholder="(85) 99999-9999"
                  className="h-10 rounded-lg border-input bg-white px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[rgba(0,0,0,0.87)]">
                  Mensagem
                </label>
                <textarea
                  placeholder="Descreva seu evento e o que precisa..."
                  className="h-24 w-full min-w-0 resize-none rounded-lg border border-input bg-transparent px-3 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                />
              </div>
              <Button className="w-full rounded-full bg-modesto-green-light py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-in-out active:scale-95">
                <Send className="mr-1.5 size-4" />
                Enviar Mensagem
              </Button>
            </form>
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-modesto-green-light/10 text-modesto-green-light">
                <Phone className="size-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[rgba(0,0,0,0.87)]">
                  WhatsApp
                </h4>
                <a
                  href="https://wa.me/5585991658242"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-modesto-green-light transition-colors hover:text-modesto-green"
                >
                  (85) 99165-8242
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-modesto-green-light/10 text-modesto-green-light">
                <Mail className="size-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[rgba(0,0,0,0.87)]">
                  E-mail
                </h4>
                <a
                  href="mailto:contato@modestoeventos.com.br"
                  className="text-sm text-modesto-green-light transition-colors hover:text-modesto-green"
                >
                  contato@modestoeventos.com.br
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-modesto-green-light/10 text-modesto-green-light">
                <Camera className="size-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[rgba(0,0,0,0.87)]">
                  Instagram
                </h4>
                <a
                  href="https://instagram.com/modesto_eventos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-modesto-green-light transition-colors hover:text-modesto-green"
                >
                  @modesto_eventos
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-modesto-green-light/10 text-modesto-green-light">
                <MapPin className="size-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[rgba(0,0,0,0.87)]">
                  Localização
                </h4>
                <p className="text-sm text-[rgba(0,0,0,0.58)]">
                  Fortaleza, Ceará, Brasil
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-modesto-green-light/10 text-modesto-green-light">
                <Clock className="size-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[rgba(0,0,0,0.87)]">
                  Horário de Funcionamento
                </h4>
                <p className="text-sm text-[rgba(0,0,0,0.58)]">
                  Segunda a Sábado: 8h às 18h
                </p>
              </div>
            </div>

            <Button
              render={
                <a
                  href="https://wa.me/5585991658242"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              className="rounded-full bg-modesto-green-light px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-in-out active:scale-95"
            >
              <Phone className="mr-1.5 size-4" />
              Fale pelo WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
