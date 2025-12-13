import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { FileDown } from 'lucide-react';
import { recentOrders, reports } from '@/data/admin';

const formatCurrency = (value) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function AdminSales() {
  return (
    <div className="container mx-auto px-4 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground">Pipelines comerciais</p>
        <h1 className="text-3xl font-bold">Vendas e relatórios</h1>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Controle de pedidos</CardTitle>
            <CardDescription>Pedidos mais recentes e status</CardDescription>
          </div>
          <Button size="sm">Registrar venda</Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pedido</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">
                    {order.id}
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </TableCell>
                  <TableCell>{order.client}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === 'Pago'
                          ? 'secondary'
                          : order.status === 'Pendente'
                          ? 'outline'
                          : 'default'
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(order.total)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Relatórios financeiros</CardTitle>
            <CardDescription>Exportações disponíveis para o financeiro</CardDescription>
          </div>
          <Button variant="outline" size="icon">
            <FileDown className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {reports.map((report) => (
            <div key={report.title} className="flex items-start justify-between rounded-lg border p-4">
              <div>
                <p className="font-semibold">{report.title}</p>
                <p className="text-sm text-muted-foreground">{report.description}</p>
              </div>
              <Button variant="link" className="px-0">
                Exportar
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default AdminSales;
