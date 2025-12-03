import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import DashboardOverview from "./pages/dashboard/DashboardOverview";
import DiscoverCampaigns from "./pages/dashboard/DiscoverCampaigns";
import MySubmissions from "./pages/dashboard/MySubmissions";
import Earnings from "./pages/dashboard/Earnings";
import Analytics from "./pages/dashboard/Analytics";
import Settings from "./pages/dashboard/Settings";
import BrandLayout from "./components/brand-dashboard/BrandLayout";
import BrandOverview from "./pages/brand/BrandOverview";
import MyCampaigns from "./pages/brand/MyCampaigns";
import CreateCampaign from "./pages/brand/CreateCampaign";
import SubmissionsReview from "./pages/brand/SubmissionsReview";
import BrandPayouts from "./pages/brand/BrandPayouts";
import BrandAnalytics from "./pages/brand/BrandAnalytics";
import BrandSettings from "./pages/brand/BrandSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            
            {/* Creator Dashboard Routes - Protected */}
            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={["creator"]}>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<DashboardOverview />} />
              <Route path="discover" element={<DiscoverCampaigns />} />
              <Route path="submissions" element={<MySubmissions />} />
              <Route path="earnings" element={<Earnings />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Brand Campaign Creation - Protected */}
            <Route path="/brand/campaigns/new" element={
              <ProtectedRoute allowedRoles={["brand"]}>
                <CreateCampaign />
              </ProtectedRoute>
            } />

            {/* Brand Dashboard Routes - Protected */}
            <Route path="/brand" element={
              <ProtectedRoute allowedRoles={["brand"]}>
                <BrandLayout />
              </ProtectedRoute>
            }>
              <Route index element={<BrandOverview />} />
              <Route path="campaigns" element={<MyCampaigns />} />
              <Route path="submissions" element={<SubmissionsReview />} />
              <Route path="payouts" element={<BrandPayouts />} />
              <Route path="analytics" element={<BrandAnalytics />} />
              <Route path="settings" element={<BrandSettings />} />
            </Route>
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
