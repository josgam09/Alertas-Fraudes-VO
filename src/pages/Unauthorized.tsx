import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="p-8 max-w-lg text-center space-y-4">
        <div className="flex justify-center">
          <Shield className="h-12 w-12 text-destructive" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Acceso no autorizado</h1>
        <p className="text-muted-foreground">
          No tienes permisos para acceder a este recurso. Intenta con un rol diferente o
          regresa al panel principal.
        </p>
        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={() => navigate(-1)}>
            Volver
          </Button>
          <Button onClick={() => navigate("/login")}>Ir a Login</Button>
        </div>
      </Card>
    </div>
  );
};

export default Unauthorized;






