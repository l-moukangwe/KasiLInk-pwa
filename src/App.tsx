import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import BrowseBusinessesPage from "./pages/BrowseBusinessesPage";
import ExplorePage from "./pages/ExplorePage";
import MyOrdersPage from "./pages/MyOrdersPage";
import DeliveryTrackingPage from "./pages/DeliveryTrackingPage";
import ProfilePage from "./pages/ProfilePage";
import EmpowermentHubPage from "./pages/EmpowermentHubPage";
import OfflinePage from "./pages/OfflinePage";
import InstallPage from "./pages/InstallPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/browse" element={<BrowseBusinessesPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/orders" element={<MyOrdersPage />} />
          <Route path="/tracking" element={<DeliveryTrackingPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/hub" element={<EmpowermentHubPage />} />
          <Route path="/offline" element={<OfflinePage />} />
          <Route path="/install" element={<InstallPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
