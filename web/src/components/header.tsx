'use client';

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Search, Menu, Phone, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-border bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold text-xl">
              P
            </div>
            <span className="font-bold text-xl hidden sm:inline">PRIMUS</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
                Produtos <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Principais linhas</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <NavLink to="/#produtos">Cimento e agregados</NavLink>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <NavLink to="/#produtos">Alvenaria e estrutura</NavLink>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <NavLink to="/#produtos">Tintas e acabamentos</NavLink>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <NavLink to="/#produtos">Ferramentas</NavLink>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
                Serviços <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Operação</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Entrega programada</DropdownMenuItem>
                <DropdownMenuItem>Coleta em obra</DropdownMenuItem>
                <DropdownMenuItem>Assessoria técnica</DropdownMenuItem>
                <DropdownMenuItem>Projetos corporativos</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`
              }
            >
              Painel
            </NavLink>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`
              }
            >
              Login
            </NavLink>
          </div>

          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xl mx-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar produtos..." className="pl-10 bg-secondary border-none" />
            </div>
            <Button size="icon" variant="secondary">
              <Search className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Phone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" className="hidden md:flex" asChild>
              <Link to="/admin">Painel</Link>
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar produtos..." className="pl-10 bg-secondary border-none" />
            </div>
            <div className="grid gap-2">
              <Button variant="ghost" className="justify-start" asChild>
                <Link to="/#produtos">Produtos</Link>
              </Button>
              <Button variant="ghost" className="justify-start">
                Serviços
              </Button>
              <Button variant="ghost" className="justify-start">
                Contato
              </Button>
            </div>
            <Button variant="secondary" className="w-full" asChild>
              <Link to="/admin">Abrir painel</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
