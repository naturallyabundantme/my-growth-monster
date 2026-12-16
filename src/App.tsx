import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import Index from "./pages/Index";
import AcceleratorOptin from "./pages/AcceleratorOptin";
import RoadmapOptin from "./pages/RoadmapOptin";
import Roadmap from "./pages/Roadmap";
import ChallengeOptin from "./pages/ChallengeOptin";
import Challenge from "./pages/Challenge";
import AdAuditOptin from "./pages/AdAuditOptin";
import AdAudit from "./pages/AdAudit";
import FunnelAuditOptin from "./pages/FunnelAuditOptin";
import FunnelAudit from "./pages/FunnelAudit";
import GrowthAudit from "./pages/GrowthAudit";
import CustomWebsite from "./pages/CustomWebsite";
import Saas from "./pages/Saas";
import IntroPricingOptin from "./pages/IntroPricingOptin";
import IntroPricing from "./pages/IntroPricing";
import Diagnostic from "./pages/Diagnostic";
import GrowthPlan from "./pages/GrowthPlan";
import ProcessPage from "./pages/Process";
import MyGrowthMonster from "./pages/MyGrowthMonster";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* My Growth Monster is the home page. */}
          <Route
            path="/"
            element={
              <Layout>
                <MyGrowthMonster />
              </Layout>
            }
          />
          {/* Legacy agency home, still reachable at /home. */}
          <Route
            path="/home"
            element={
              <Layout>
                <Index />
              </Layout>
            }
          />
          {/* The Accelerator is now My Growth Monster — old links land on the home page. */}
          <Route path="/accelerator" element={<Navigate to="/" replace />} />
          <Route path="/accelerator-optin" element={<AcceleratorOptin />} />
          <Route path="/roadmap-optin" element={<RoadmapOptin />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/challenge-optin" element={<ChallengeOptin />} />
          <Route path="/challenge" element={<Challenge />} />
          <Route path="/ad-audit-optin" element={<AdAuditOptin />} />
          <Route path="/ad-audit" element={<AdAudit />} />
          <Route path="/funnel-audit-optin" element={<FunnelAuditOptin />} />
          <Route path="/funnel-audit" element={<FunnelAudit />} />
          <Route path="/growth-audit" element={<GrowthAudit />} />
          <Route path="/custom-website" element={<CustomWebsite />} />
          <Route path="/saas" element={<Saas />} />
          <Route path="/intro-pricing-optin" element={<IntroPricingOptin />} />
          <Route path="/intro-pricing" element={<IntroPricing />} />
          <Route path="/diagnostic" element={<Diagnostic />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route
            path="/growth-plan"
            element={
              <Layout>
                <GrowthPlan />
              </Layout>
            }
          />
          <Route
            path="/my-growth-monster"
            element={
              <Layout>
                <MyGrowthMonster />
              </Layout>
            }
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route
            path="*"
            element={
              <Layout>
                <NotFound />
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
