export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Chaveiro Sul da Ilha</h3>
              <p className="opacity-80 leading-relaxed">
                Soluções profissionais em chaveiro para residências, comércios e veículos em Florianópolis.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Serviços</h4>
              <ul className="space-y-2 opacity-80">
                <li>Abertura de portas</li>
                <li>Cópia de chaves</li>
                <li>Troca de fechaduras</li>
                <li>Chaves codificadas</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <ul className="space-y-2 opacity-80">
                <li>Tel: (48) 98498-7858</li>
                <li>WhatsApp: (48) 98498-7858</li>
                <li>Armação, Florianópolis - SC</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-80">
            <p>&copy; {new Date().getFullYear()} Chaveiro Sul da Ilha. Todos os direitos reservados.</p>
            <p className="mt-2 text-sm">
              Criado por{" "}
              <a
                href="https://webstudiosites.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent transition-colors"
              >
                WebStudio
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
