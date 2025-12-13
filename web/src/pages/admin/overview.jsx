import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Line, LineChart, XAxis, CartesianGrid, Bar, BarChart } from 'recharts';
import {
  ArrowUpRight,
  DollarSign,
  ShoppingBag,
  Package,
  Users,
} from 'lucide-react';
import { kpis, monthlySales, categoryBreakdown } from '@/data/admin';

const iconMap = {
  DollarSign,
  ShoppingBag,
  Package,
  Users,
};

const salesChartConfig = {
  revenue: {
    label: 'Receita (R$ mil)',
    color: 'hsl(var(--primary))',
  },
  orders: {
    label: 'Pedidos',
    color: 'hsl(var(--chart-2))',
  },
};

const categoryChartConfig = {
  volume: {
    label: 'Participação (%)',
    color: 'hsl(var(--chart-3))',
  },
};

const formatCurrency = (value) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function AdminOverview() {
  const [range, setRange] = useState('30d');

  return (
    <div className="container mx-auto px-4 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground">Resumo executivo</p>
        <h1 className="text-3xl font-bold">Indicadores em tempo real</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <Card key={item.label}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{item.label}</CardTitle>
                {Icon ? <Icon className="h-5 w-5 text-primary" /> : null}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {item.label === 'Receita do mês'
                    ? formatCurrency(item.value)
                    : item.label === 'Pedidos confirmados'
                    ? `${item.value}`
                    : item.value}
                </div>
                <p className="text-xs text-muted-foreground">{item.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <CardTitle>Evolução de vendas</CardTitle>
              <CardDescription>Receita e volume de pedidos</CardDescription>
            </div>
            <div className="flex gap-2">
              {['7d', '30d', '90d'].map((option) => (
                <Badge
                  key={option}
                  variant={range === option ? 'default' : 'outline'}
                  className="cursor-pointer px-3 py-2 text-xs"
                  onClick={() => setRange(option)}
                >
                  {option}
                </Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={salesChartConfig} className="min-h-[300px]">
              <LineChart data={monthlySales}>
                <CartesianGrid stroke="currentColor" opacity={0.1} vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  stroke="currentColor"
                  opacity={0.5}
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      indicator="line"
                      formatter={(value, name) => {
                        if (name === 'revenue') {
                          return [`R$ ${Number(value).toFixed(0)} mil`, 'Receita'];
                        }
                        return [`${value} pedidos`, 'Pedidos'];
                      }}
                    />
                  }
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="var(--color-orders)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Participação por categoria</CardTitle>
            <CardDescription>Últimos 30 dias</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={categoryChartConfig} className="min-h-[300px]">
              <BarChart data={categoryBreakdown}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                <XAxis dataKey="category" tickLine={false} axisLine={false} tickMargin={12} />
                <ChartTooltip
                  cursor={{ fill: 'hsl(var(--muted))', opacity: 0.2 }}
                  content={
                    <ChartTooltipContent
                      indicator="bar"
                      formatter={(value) => [`${value}%`, 'Participação']}
                    />
                  }
                />
                <Bar dataKey="volume" fill="var(--color-volume)" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ChartContainer>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Meta mensal</span>
                <span className="font-semibold">{formatCurrency(450000)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Faturado</span>
                <span className="font-semibold text-primary flex items-center gap-1">
                  {formatCurrency(412000)}
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AdminOverview;
