import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, ChevronDown, BarChart3, ShoppingBag, Boxes, Shield, Users2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const baseLinks = [{ to: '/admin', label: 'Visão geral', end: true }];
const operacao = [
  { to: '/admin/vendas', label: 'Vendas', icon: ShoppingBag },
  { to: '/admin/estoque', label: 'Estoque', icon: Boxes },
  { to: '/admin/vendas', label: 'Relatórios', icon: BarChart3 },
];
const equipe = [{ to: '/admin/usuarios', label: 'Usuários', icon: Users2 }];

export function AdminHeader() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
    }`;

  return (
    <header className="border-b border-border bg-gradient-to-r from-card to-card/60 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase text-muted-foreground">Painel Administrativo</p>
            <p className="text-lg font-semibold">Primus Console</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="outline" asChild>
              <NavLink to="/">Ver site</NavLink>
            </Button>
            <Button>Registrar venda</Button>
          </div>
          <Button className="md:hidden" size="icon" variant="ghost" onClick={() => setOpen(!open)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex flex-col border-t border-border pb-4 pt-3 md:flex-row md:items-center md:gap-6 md:border-none md:pb-0">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
            {baseLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary border border-primary/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary">
                Operação <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel className="flex items-center gap-2">
                  <Shield className="h-4 w-4" /> Módulos
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {operacao.map((item) => (
                  <DropdownMenuItem asChild key={item.to}>
                    <NavLink to={item.to} className="flex items-center gap-2 text-sm" onClick={() => setOpen(false)}>
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                      {item.label}
                    </NavLink>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary">
                Equipe <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel className="flex items-center gap-2">
                  <Users2 className="h-4 w-4" /> Acessos
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {equipe.map((item) => (
                  <DropdownMenuItem asChild key={item.to}>
                    <NavLink to={item.to} className="flex items-center gap-2 text-sm" onClick={() => setOpen(false)}>
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                      {item.label}
                    </NavLink>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {open && (
            <div className="mt-3 flex flex-col gap-2 md:hidden">
              <Button variant="outline" asChild>
                <NavLink to="/">Ver site</NavLink>
              </Button>
              <Button>Registrar venda</Button>
              <div className="grid gap-2">
                <NavLink to="/admin" className={linkClass} onClick={() => setOpen(false)}>
                  Visão geral
                </NavLink>
                <NavLink to="/admin/vendas" className={linkClass} onClick={() => setOpen(false)}>
                  Vendas
                </NavLink>
                <NavLink to="/admin/estoque" className={linkClass} onClick={() => setOpen(false)}>
                  Estoque
                </NavLink>
                <NavLink to="/admin/usuarios" className={linkClass} onClick={() => setOpen(false)}>
                  Usuários
                </NavLink>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
