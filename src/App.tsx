import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Attorney from "./pages/Attorney";
import PracticeAreas from "./pages/PracticeAreas";
import Immigration from "./pages/Immigration";
import SocialSecurity from "./pages/SocialSecurity";
import PersonalInjury from "./pages/PersonalInjury";
import FAQ from "./pages/FAQ";
import Testimonials from "./pages/Testimonials";
import UsefulLinks from "./pages/UsefulLinks";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/attorney" element={<Attorney />} />
            <Route path="/practice-areas" element={<PracticeAreas />} />
            <Route path="/practice-areas/immigration" element={<Immigration />} />
            <Route path="/practice-areas/social-security" element={<SocialSecurity />} />
            <Route path="/practice-areas/personal-injury" element={<PersonalInjury />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/useful-links" element={<UsefulLinks />} />
            <Route path="/contact" element={<Contact />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
