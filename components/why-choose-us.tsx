import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

const benefits = [
  "Atendimento emergencial 24 horas",
  "Profissionais treinados e experientes",
  "Equipamentos modernos e de precisão",
  "Orçamento sem compromisso",
  "Garantia em todos os serviços",
  "Atendimento em toda região sul da ilha",
]

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image side */}
          <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/banner-chaveiro-2-wDkv82IWv48zhBDzrUepXGXIvBu7fi.jpg"
              alt="Profissional chaveiro Chaveiro Sul da Ilha"
              fill
              className="object-cover"
            />
          </div>

          {/* Content side - Updated company name */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              Por que escolher a <span className="text-primary">Chaveiro Sul da Ilha</span>?
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Com mais de 10 anos de experiência, oferecemos soluções rápidas e seguras para todos os tipos de problemas
              com fechaduras e chaves.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
