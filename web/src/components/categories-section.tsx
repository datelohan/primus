import { Card } from "@/components/ui/card"
import { Hammer, Wrench, Paintbrush, Lightbulb, Package, Truck } from "lucide-react"

const categories = [
  {
    name: "Cimento e Argamassa",
    icon: Package,
    description: "Cimento, argamassa, cal e muito mais",
  },
  {
    name: "Ferramentas",
    icon: Hammer,
    description: "Ferramentas manuais e elétricas",
  },
  {
    name: "Hidráulica",
    icon: Wrench,
    description: "Tubos, conexões e acessórios",
  },
  {
    name: "Tintas",
    icon: Paintbrush,
    description: "Tintas, vernizes e acessórios",
  },
  {
    name: "Elétrica",
    icon: Lightbulb,
    description: "Fios, disjuntores e iluminação",
  },
  {
    name: "Areia e Pedra",
    icon: Truck,
    description: "Materiais para alicerce e acabamento",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Categorias de Produtos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card key={category.name} className="p-6 hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
