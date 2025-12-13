export const monthlySales = [
  { month: 'Jan', revenue: 210, orders: 320 },
  { month: 'Fev', revenue: 240, orders: 342 },
  { month: 'Mar', revenue: 265, orders: 368 },
  { month: 'Abr', revenue: 230, orders: 331 },
  { month: 'Mai', revenue: 280, orders: 394 },
  { month: 'Jun', revenue: 300, orders: 412 },
  { month: 'Jul', revenue: 315, orders: 426 },
  { month: 'Ago', revenue: 298, orders: 401 },
  { month: 'Set', revenue: 332, orders: 448 },
  { month: 'Out', revenue: 355, orders: 470 },
  { month: 'Nov', revenue: 372, orders: 495 },
  { month: 'Dez', revenue: 412, orders: 520 },
];

export const categoryBreakdown = [
  { category: 'Estrutura', volume: 38 },
  { category: 'Alvenaria', volume: 24 },
  { category: 'Acabamento', volume: 18 },
  { category: 'Ferramentas', volume: 12 },
  { category: 'Logística', volume: 8 },
];

export const kpis = [
  {
    label: 'Receita do mês',
    value: 420000,
    change: '+18% vs mês anterior',
    icon: 'DollarSign',
  },
  {
    label: 'Pedidos confirmados',
    value: 520,
    change: '+42 novos contratos',
    icon: 'ShoppingBag',
  },
  {
    label: 'Itens no estoque',
    value: 1480,
    change: '32 produtos críticos',
    icon: 'Package',
  },
  {
    label: 'Usuários ativos',
    value: 28,
    change: 'Equipe comercial e logística',
    icon: 'Users',
  },
];

export const recentOrders = [
  {
    id: 'PED-3041',
    client: 'Construtora Atlas',
    total: 12840,
    status: 'Pago',
    date: '11 Dez',
  },
  {
    id: 'PED-3040',
    client: 'Residencial Horizonte',
    total: 8540,
    status: 'Pendente',
    date: '10 Dez',
  },
  {
    id: 'PED-3038',
    client: 'Engenharia Boreal',
    total: 19670,
    status: 'Faturado',
    date: '08 Dez',
  },
  {
    id: 'PED-3035',
    client: 'Obra Jardim Europa',
    total: 6370,
    status: 'Pago',
    date: '04 Dez',
  },
];

export const inventoryAlerts = [
  {
    product: 'Cimento CP II 50kg',
    category: 'Estrutura',
    stock: 32,
    status: 'Crítico',
    trend: '-18% vs semana passada',
  },
  {
    product: 'Bloco cerâmico 6 furos',
    category: 'Alvenaria',
    stock: 240,
    status: 'Baixo',
    trend: '-7% vs semana passada',
  },
  {
    product: 'Perfil metálico galvanizado',
    category: 'Estrutura',
    stock: 76,
    status: 'Regular',
    trend: '+3% reposição',
  },
];

export const reports = [
  {
    title: 'Relatório de vendas semanal',
    description: 'Resumo por categoria e ticket médio',
  },
  {
    title: 'Projeção de faturamento trimestral',
    description: 'Comparativo com o mesmo período de 2024',
  },
  {
    title: 'Custo logístico por rota',
    description: 'Baseado nos pedidos entregues em 30 dias',
  },
];

export const staffMembers = [
  {
    name: 'Beatris MM',
    role: 'Gerente Comercial',
    level: 'Administrador',
    lastAccess: 'Hoje • 08:15',
  },
  {
    name: 'João Mendes',
    role: 'Supervisor de Estoque',
    level: 'Estoque',
    lastAccess: 'Ontem • 19:42',
  },
  {
    name: 'Patrícia Nunes',
    role: 'Coordenadora Financeira',
    level: 'Financeiro',
    lastAccess: 'Ontem • 17:10',
  },
  {
    name: 'Ricardo Takeda',
    role: 'Consultor Comercial',
    level: 'Vendas',
    lastAccess: '08 Dez • 11:47',
  },
];
