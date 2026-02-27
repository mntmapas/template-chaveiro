import { Card, CardContent } from "@/components/ui/card"
import { DoorOpen, Key, Lock, Car, Clock, MapPin } from "lucide-react"

const services = [
  {
    icon: DoorOpen,
    title: "Abertura de Portas",
    description:
      "Abertura de portas residenciais, comerciais e veiculares. Serviço rápido e sem danos à sua fechadura.",
  },
  {
    icon: Key,
    title: "Cópia de Chaves",
    description: "Cópia de chaves automotivas, residenciais e industriais. Chaves simples, codificadas e inteligentes.",
  },
  {
    icon: Lock,
    title: "Troca de Fechaduras",
    description: "Instalação e troca de fechaduras de todos os tipos. Fechaduras digitais, tetra e multiponto.",
  },
  {
    icon: Car,
    title: "Chaves Automotivas",
    description: "Chaves codificadas e inteligentes para veículos. Programação de controles e transponders.",
  },
  {
    icon: Clock,
    title: "Emergências 24h",
    description: "Atendimento emergencial 24 horas para portas trancadas. Resposta rápida em toda a região.",
  },
  {
    icon: MapPin,
    title: "Sul da Ilha",
    description: "Atendimento em toda a região sul da ilha de Florianópolis. Armação, Campeche, Ribeirão e região.",
  },
]

export function Services() {
  return (
    <section className="py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Nossos serviços</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Soluções completas em chaveiro para residências, comércios e veículos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="border-2 hover:border-primary transition-colors duration-300 bg-card">
              <CardContent className="pt-8 pb-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-2">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
