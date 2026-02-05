import { ShieldAlert, Radio, AlertTriangle, Database, BarChart3, Settings, UserCog, UserCheck, Users } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  SidebarFooter,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const { open } = useSidebar();
  const { user, logout } = useAuth();

  const items = [
    { title: "Live Stream", url: "/", icon: Radio, roles: ["admin", "supervisor", "analyst"] },
    { title: "Cola de Alertas", url: "/alerts", icon: AlertTriangle, roles: ["admin", "supervisor", "analyst"] },
    { title: "Watchlist", url: "/watchlist", icon: Database, roles: ["admin", "supervisor"] },
    { title: "Analytics", url: "/analytics", icon: BarChart3, roles: ["admin", "supervisor"] },
    { title: "Configuración", url: "/settings", icon: Settings, roles: ["admin"] },
    { title: "Admin Panel", url: "/admin", icon: UserCog, roles: ["admin"] },
    { title: "Supervisor", url: "/supervisor", icon: Users, roles: ["supervisor"] },
    { title: "Analista", url: "/analyst", icon: UserCheck, roles: ["analyst"] },
  ];

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarContent>
        <SidebarGroup>
          <div className="flex items-center gap-2 px-4 py-3">
            <ShieldAlert className="h-6 w-6 text-primary" />
            {open && (
              <div>
                <p className="text-sm font-semibold text-sidebar-foreground">AlertVoucher Shield</p>
                <p className="text-xs text-muted-foreground">Detección de Fraude</p>
              </div>
            )}
          </div>
          
          <SidebarGroupLabel className={open ? "" : "sr-only"}>Navegación</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items
                .filter(item => !user || item.roles.includes(user.role))
                .map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      end
                      className="hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border px-4 py-3">
        {user ? (
          <div className="flex items-center justify-between gap-2 w-full">
            <div className="flex flex-col">
              <p className="text-sm font-medium text-sidebar-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
              <Badge className="w-fit mt-1" variant="outline">
                Rol: {user.role}
              </Badge>
            </div>
            <Button size="sm" variant="ghost" onClick={logout}>
              Salir
            </Button>
          </div>
        ) : (
          <NavLink to="/login" className="text-sm text-sidebar-foreground">
            Iniciar sesión
          </NavLink>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
