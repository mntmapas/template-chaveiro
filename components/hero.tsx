import { Button } from "@/components/ui/button"
import { Phone, MessageCircle } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const whatsappNumber = "5548984987858"
  const phoneNumber = "48984987858"

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary text-primary-foreground">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/chaveiro-girl-120x675.jpg"
          alt="Chaveiro profissional trabalhando"
          fill
          className="object-cover object-[25%_center] md:object-center opacity-20"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/30 text-accent-foreground text-sm font-medium border border-accent/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Atendimento 24 horas
          </div>

          {/* Main heading - Updated company name */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            Chaveiro Sul da Ilha <span className="text-accent">Chaveiro Profissional</span>
          </h1>

          {/* Subheading - Updated description for locksmith services */}
          <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-2xl mx-auto text-pretty leading-relaxed">
            {
              "Abertura de portas e veículos, cópia de chaves e troca de fechaduras em toda região sul da ilha, Costeira, Carianos, Rio Tavares e Tapera.\n Atendimento rápido com equipe especializada."
            }
          </p>

          {/* CTA Buttons - Updated phone number and WhatsApp message */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-lg px-8 py-6 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              asChild
            >
              <a
                href={`https://wa.me/${whatsappNumber}?text=Olá! Preciso de um chaveiro urgente!`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg px-8 py-6 border-2 border-white/20 bg-transparent text-white hover:bg-white/10"
              asChild
            >
              <a href={`tel:${phoneNumber}`}>
                <Phone className="mr-2 h-5 w-5" />
                (48) 98498-7858
              </a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent">24h</div>
              <div className="text-sm text-primary-foreground/70 mt-1">Atendimento</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent">+25</div>
              <div className="text-sm text-primary-foreground/70 mt-1">Anos de experiência</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent">2000+</div>
              <div className="text-sm text-primary-foreground/70 mt-1">Atendimentos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
