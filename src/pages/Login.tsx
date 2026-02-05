import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { roleRedirect, useAuth } from "@/context/AuthContext";

const demoCreds = [
  { role: "Administrador", email: "admin@jetsmart.com", password: "password123" },
  { role: "Supervisor", email: "supervisor@jetsmart.com", password: "password123" },
  { role: "Analista", email: "analista@jetsmart.com", password: "password123" },
];

const Login = () => {
  const { user, users, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(demoCreds[0].email);
  const [password, setPassword] = useState(demoCreds[0].password);
  const from = (location.state as { from?: Location })?.from?.pathname;

  useEffect(() => {
    if (user) {
      navigate(from || roleRedirect(user.role), { replace: true });
    }
  }, [user, navigate, from]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    const result = login(email, password);
    if (!result.success) {
      toast.error(result.message);
      return;
    }
    toast.success("Autenticación exitosa");
    const role = matched?.role ?? user?.role;
    const redirectTo = role ? from || roleRedirect(role) : "/";
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.10),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(139,92,246,0.12),transparent_30%)] bg-background px-4">
      <Card className="w-full max-w-5xl grid md:grid-cols-5 border-border overflow-hidden shadow-xl shadow-primary/10">
        <div className="md:col-span-2 bg-gradient-to-b from-primary/15 via-background to-background p-8 flex flex-col gap-5 border-b md:border-b-0 md:border-r border-border">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg border border-border bg-background/80 flex items-center justify-center">
              <ShieldAlert className="h-7 w-7 text-primary" />
            </div>
            <div>
              <p className="text-xs uppercase text-primary font-semibold tracking-[0.24em]">
                AlertVoucher Shield
              </p>
              <h1 className="text-xl font-bold text-foreground">Acceso seguro</h1>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Ingresa con credenciales demo o tus datos. Te redirigiremos automáticamente según tu rol
            (admin, supervisor, analista).
          </p>
          <Separator />
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-muted-foreground">Credenciales demo</p>
              <Badge variant="outline">password123</Badge>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {demoCreds.map((item) => (
                <button
                  key={item.email}
                  type="button"
                  onClick={() => {
                    setEmail(item.email);
                    setPassword(item.password);
                  }}
                  className="flex items-center justify-between w-full rounded-lg border border-border px-3 py-2 hover:bg-primary/10 text-left transition"
                >
                  <div>
                    <p className="text-foreground font-medium">{item.role}</p>
                    <p className="text-xs text-muted-foreground">{item.email}</p>
                  </div>
                  <Badge variant="secondary">{item.role}</Badge>
                </button>
              ))}
            </div>
          </div>
          <div className="hidden md:block text-[11px] text-muted-foreground/80">
            • Autenticación persistente (localStorage) • Redirección por rol • Rutas protegidas
          </div>
        </div>

        <form className="md:col-span-3 p-8 space-y-5 bg-background" onSubmit={handleLogin}>
          <div className="space-y-2">
            <Label htmlFor="email">Email corporativo</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@jetsmart.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full">
            Ingresar
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            Acceso protegido. Se redirige según el rol al panel correspondiente.
          </p>
        </form>
      </Card>
    </div>
  );
};

export default Login;

