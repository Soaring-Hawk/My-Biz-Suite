import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import GrowthStack from "./pages/GrowthStack";
import VoiceAI from "./pages/VoiceAI";
import VoiceAIROI from "./pages/VoiceAIROI";
import ConversationAI from "./pages/ConversationAI";
import Blog from "./pages/Blog";
import ScrollToTop from "./components/ScrollToTop";
import FunnelBuilder from "./pages/FunnelBuilder";
import ContentAI from "./pages/ContentAI";
import WorkflowAI from "./pages/WorkflowAI";
import ReviewsAI from "./pages/ReviewsAI";
import Store from "./pages/Store";
import WalletFees from "./pages/WalletFees";
import Support from "./pages/Support";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import CookiePolicy from "./pages/CookiePolicy";

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
      <Route path="/" component={Home} />
      <Route path="/features" component={Features} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/growth-stack" component={GrowthStack} />
      <Route path="/ai-tools/voice-ai/roi-calculator" component={VoiceAIROI} />
      <Route path="/ai-tools/voice-ai" component={VoiceAI} />
      <Route path="/ai-tools/conversation-ai" component={ConversationAI} />
      <Route path="/ai-tools/funnel-builder" component={FunnelBuilder} />
      <Route path="/ai-tools/content-ai" component={ContentAI} />
      <Route path="/ai-tools/workflow-ai" component={WorkflowAI} />
      <Route path="/ai-tools/reviews-ai" component={ReviewsAI} />
      <Route path="/blog" component={Blog} />
      <Route path="/store" component={Store} />
      <Route path="/wallet-fees" component={WalletFees} />
      <Route path="/support" component={Support} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms" component={Terms} />
      <Route path="/cookies" component={CookiePolicy} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
