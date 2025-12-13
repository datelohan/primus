import { Card } from "@/components/ui/card"
import { Truck, Shield, Clock } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Entrega Rápida",
    description: "Entregamos em até 24h na sua região",
  },
  {
    icon: Shield,
    title: "Produtos Certificados",
    description: "Garantia de qualidade em todos os produtos",
  },
  {
    icon: Clock,
    title: "Atendimento 24/7",
    description: "Suporte sempre disponível para você",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full mb-4">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
