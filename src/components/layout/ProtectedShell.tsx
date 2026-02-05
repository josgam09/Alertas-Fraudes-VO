import { Outlet } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";

export function ProtectedShell() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
}






