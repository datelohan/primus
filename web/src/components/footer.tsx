import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold text-xl">
                P
              </div>
              <span className="font-bold text-xl">PRIMUS</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Materiais de construÇõÇœo de qualidade para profissionais e particulares desde 2010.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Categorias</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Cimento e Argamassa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Ferramentas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  HidrÇ­ulica
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Tintas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  ElÇ¸trica
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Atendimento</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(11) 3456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contato@primus.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1" />
                <span>
                  Av. das ConstruÇõÇæes, 1234
                  <br />
                  SÇœo Paulo - SP
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Redes Sociais</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>¶¸ 2025 PRIMUS. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
