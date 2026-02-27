import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react"

export function Contact() {
  const whatsappNumber = "5548984987858"
  const phoneNumber = "48984987858"

  return (
    <section className="py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Entre em contato</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Estamos prontos para atender você a qualquer momento com o melhor serviço de chaveiro
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className="space-y-6">
            <Card className="bg-card">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Endereço</h3>
                    <p className="text-muted-foreground">
                      Rod. Francisco Thomaz dos Santos, 1797
                      <br />
                      Armação, Florianópolis - SC, 88066-000
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Telefone / WhatsApp</h3>
                    <a
                      href={`tel:${phoneNumber}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      (48) 98498-7858
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Horário</h3>
                    <p className="text-muted-foreground">
                      Atendimento 24 horas
                      <br />
                      Todos os dias da semana
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Card - Updated colors to use orange accent */}
          <Card className="bg-[#F38F36] text-white border-0">
            <CardContent className="pt-12 pb-12 text-center space-y-6">
              <h3 className="text-3xl font-bold">Precisa de um chaveiro agora?</h3>
              <p className="text-lg opacity-90">
                Entre em contato imediatamente pelo WhatsApp e um profissional estará a caminho!
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="w-full text-lg py-6 bg-primary hover:bg-primary/90 text-white"
                asChild
              >
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Olá! Preciso de um chaveiro urgente!`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Chamar Agora
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
