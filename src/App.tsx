import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import Index from "./pages/Index";
import RoadmapOptin from "./pages/RoadmapOptin";
import Roadmap from "./pages/Roadmap";
import ChallengeOptin from "./pages/ChallengeOptin";
import Challenge from "./pages/Challenge";
import AdAuditOptin from "./pages/AdAuditOptin";
import AdAudit from "./pages/AdAudit";
import FunnelAuditOptin from "./pages/FunnelAuditOptin";
import FunnelAudit from "./pages/FunnelAudit";
import CustomWebsite from "./pages/CustomWebsite";
import Saas from "./pages/Saas";
import IntroPricing from "./pages/IntroPricing";
import GrowthPlan from "./pages/GrowthPlan";
import ProcessPage from "./pages/Process";
import GrowthStages from "./pages/GrowthStages";
import MyGrowthMonster from "./pages/MyGrowthMonster";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import { ConsentBanner } from "./components/ConsentBanner";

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
          <Route path="/roadmap-optin" element={<RoadmapOptin />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/challenge-optin" element={<ChallengeOptin />} />
          <Route path="/challenge" element={<Challenge />} />
          <Route path="/ad-audit-optin" element={<AdAuditOptin />} />
          <Route path="/ad-audit" element={<AdAudit />} />
          <Route path="/funnel-audit-optin" element={<FunnelAuditOptin />} />
          <Route path="/funnel-audit" element={<FunnelAudit />} />
          <Route
            path="/growth-audit"
            element={<Navigate to="/#book-session" replace />}
          />
          <Route path="/custom-website" element={<CustomWebsite />} />
          <Route path="/saas" element={<Saas />} />
          <Route path="/intro-pricing" element={<IntroPricing />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route
            path="/growth-stages"
            element={
              <Layout>
                <GrowthStages />
              </Layout>
            }
          />
          <Route
            path="/growth-plan"
            element={
              <Layout>
                <GrowthPlan />
              </Layout>
            }
          />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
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
        <ConsentBanner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
