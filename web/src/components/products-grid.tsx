import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import cimentoImg from '@/assets/saco-de-cimento.jpg';
import tijoloImg from '@/assets/tijolo-ceramico.jpg';
import argamassaImg from '@/assets/argamassa.jpg';
import tintaImg from '@/assets/lata-de-tinta-branca.jpg';
import areiaImg from '@/assets/areia-para-construcao.jpg';
import furadeiraImg from '@/assets/furadeira-eletrica.jpg';

const products = [
  {
    id: 1,
    name: 'Cimento CP II 50kg',
    price: 32.9,
    image: cimentoImg,
    category: 'Cimento',
  },
  {
    id: 2,
    name: 'Tijolo Cerâmico 6 Furos',
    price: 0.85,
    image: tijoloImg,
    category: 'Alvenaria',
  },
  {
    id: 3,
    name: 'Argamassa AC III 20kg',
    price: 24.5,
    image: argamassaImg,
    category: 'Argamassa',
  },
  {
    id: 4,
    name: 'Tinta Acrílica Branca 18L',
    price: 189.9,
    image: tintaImg,
    category: 'Tintas',
  },
  {
    id: 5,
    name: 'Areia Média (m³)',
    price: 85.0,
    image: areiaImg,
    category: 'Agregados',
  },
  {
    id: 6,
    name: 'Furadeira de Impacto',
    price: 345.0,
    image: furadeiraImg,
    category: 'Ferramentas',
  },
];

export function ProductsGrid() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Produtos em Destaque</h2>
          <Button variant="outline">Ver Todos</Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-2xl font-bold text-primary">R$ {product.price.toFixed(2)}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full" size="lg">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Adicionar ao Carrinho
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
