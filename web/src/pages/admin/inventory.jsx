import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { inventoryAlerts } from '@/data/admin';

export function AdminInventory() {
  return (
    <div className="container mx-auto px-4 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground">Giro e reposição</p>
        <h1 className="text-3xl font-bold">Controle de estoque</h1>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Itens monitorados</CardTitle>
            <CardDescription>Produtos com baixo estoque ou alta demanda</CardDescription>
          </div>
          <Button variant="outline">Gerar ordem de compra</Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {inventoryAlerts.map((item) => (
            <div key={item.product} className="flex items-start justify-between rounded-lg border p-4">
              <div>
                <p className="font-semibold">{item.product}</p>
                <p className="text-sm text-muted-foreground">{item.category}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.trend}</p>
              </div>
              <div className="text-right">
                <Badge
                  variant={
                    item.status === 'Crítico'
                      ? 'destructive'
                      : item.status === 'Baixo'
                      ? 'secondary'
                      : 'outline'
                  }
                >
                  {item.status}
                </Badge>
                <p className="text-2xl font-semibold mt-2">{item.stock}</p>
                <p className="text-xs text-muted-foreground">unidades</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Fluxo operacional</CardTitle>
          <CardDescription>Checklist rápido para equipe de estoque</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>• Conferir notas fiscais recebidas nas últimas 24h</p>
          <p>• Priorizar separação de pedidos da rota Zona Oeste</p>
          <p>• Atualizar inventário físico da área de ferragens</p>
          <p>• Revisar contratos de fornecedor para cimento CP II</p>
        </CardContent>
      </Card>
    </div>
  );
}

export default AdminInventory;
