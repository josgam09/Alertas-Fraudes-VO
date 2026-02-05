import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LiveStream from "./pages/LiveStream";
import BookingDetail from "./pages/BookingDetail";
import Alerts from "./pages/Alerts";
import Watchlist from "./pages/Watchlist";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { ProtectedShell } from "./components/layout/ProtectedShell";
import AdminDashboard from "./pages/AdminDashboard";
import SupervisorDashboard from "./pages/SupervisorDashboard";
import AnalystDashboard from "./pages/AnalystDashboard";
import { AuthProvider } from "./context/AuthContext";

const queryClient = new QueryClient();

const App = () => (
  <AuthProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<ProtectedShell />}>
                <Route path="/" element={<LiveStream />} />
                <Route path="/booking/:id" element={<BookingDetail />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/watchlist" element={<Watchlist />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />

                <Route element={<ProtectedRoute roles={["admin"]} />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                </Route>
                <Route element={<ProtectedRoute roles={["supervisor"]} />}>
                  <Route path="/supervisor" element={<SupervisorDashboard />} />
                </Route>
                <Route element={<ProtectedRoute roles={["analyst"]} />}>
                  <Route path="/analyst" element={<AnalystDashboard />} />
                </Route>

                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </AuthProvider>
);

export default App;
