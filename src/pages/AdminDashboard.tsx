import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/types/auth";

const roleColors: Record<UserRole, string> = {
  admin: "bg-primary/10 text-primary",
  supervisor: "bg-blue-500/15 text-blue-400",
  analyst: "bg-emerald-500/15 text-emerald-400",
};

const AdminDashboard = () => {
  const { users, createUser, toggleUser } = useAuth();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>("analyst");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      toast.error("Completa nombre y email");
      return;
    }
    createUser({ email, name, role });
    toast.success("Usuario creado");
    setEmail("");
    setName("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Panel de Administración</h1>
        <p className="text-muted-foreground">
          Configura usuarios, campos, listas y dashboards por rol.
        </p>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="users">Gestión de Usuarios</TabsTrigger>
          <TabsTrigger value="fields">Gestión de Campos</TabsTrigger>
          <TabsTrigger value="lists">Gestión de Listas</TabsTrigger>
          <TabsTrigger value="dashboards">Gestión de Dashboards</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <Card className="p-4 space-y-3">
            <h3 className="text-lg font-semibold">Crear usuario</h3>
            <form className="grid md:grid-cols-3 gap-3" onSubmit={handleCreate}>
              <div className="space-y-1">
                <Label>Nombre</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Email</Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Rol</Label>
                <select
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                >
                  <option value="admin">Administrador</option>
                  <option value="supervisor">Supervisor</option>
                  <option value="analyst">Analista</option>
                </select>
              </div>
              <div className="md:col-span-3">
                <Button type="submit">Crear usuario</Button>
              </div>
            </form>
          </Card>

          <Card className="p-4 space-y-3">
            <h3 className="text-lg font-semibold">Usuarios existentes</h3>
            <div className="grid gap-2">
              {users.map((u) => (
                <div
                  key={u.email}
                  className="flex items-center justify-between rounded-lg border border-border px-3 py-2"
                >
                  <div>
                    <p className="font-medium text-foreground">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                    <div className="flex gap-2 mt-1">
                      <Badge className={roleColors[u.role]}> {u.role} </Badge>
                      <Badge variant={u.active ? "default" : "outline"}>
                        {u.active ? "Activo" : "Inactivo"}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={u.active}
                      onCheckedChange={() => toggleUser(u.email)}
                      aria-label="Activar/desactivar"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="fields">
          <Card className="p-4 space-y-2">
            <h3 className="text-lg font-semibold">Gestión de Campos</h3>
            <p className="text-muted-foreground">
              Placeholder: agrega lógica para crear, categorizar y activar/desactivar campos
              personalizados.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="lists">
          <Card className="p-4 space-y-2">
            <h3 className="text-lg font-semibold">Gestión de Listas</h3>
            <p className="text-muted-foreground">
              Placeholder: administra listas desplegables, opciones y estados.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="dashboards">
          <Card className="p-4 space-y-2">
            <h3 className="text-lg font-semibold">Gestión de Dashboards</h3>
            <p className="text-muted-foreground">
              Placeholder: configura dashboards y widgets por rol, activación y asignación.
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;






