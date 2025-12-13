import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { staffMembers } from '@/data/admin';

export function AdminUsers() {
  return (
    <div className="container mx-auto px-4 space-y-8">
      <div>
        <p className="text-sm text-muted-foreground">Segurança e acesso</p>
        <h1 className="text-3xl font-bold">Usuários e permissões</h1>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Equipe conectada</CardTitle>
            <CardDescription>Colaboradores com acesso ao sistema</CardDescription>
          </div>
          <Button size="sm">Adicionar usuário</Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {staffMembers.map((user) => (
            <div key={user.name} className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.role}</p>
                <p className="text-xs text-muted-foreground mt-1">{user.lastAccess}</p>
              </div>
              <Badge variant="secondary">{user.level}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Perfis de acesso</CardTitle>
          <CardDescription>Camadas de permissão predefinidas</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">Administrador:</span> libera configurações,
            usuários e visão financeira completa.
          </p>
          <p>
            <span className="font-semibold text-foreground">Vendas:</span> acesso a pedidos, relatórios
            comerciais e importação de leads.
          </p>
          <p>
            <span className="font-semibold text-foreground">Estoque:</span> foco em inventário, reposição
            e checklist operacional.
          </p>
          <p>
            <span className="font-semibold text-foreground">Financeiro:</span> exportação de notas,
            fluxo de caixa e conciliação.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default AdminUsers;
