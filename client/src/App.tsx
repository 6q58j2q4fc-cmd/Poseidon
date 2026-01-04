import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Products from "@/pages/Products";
import Capabilities from "@/pages/Capabilities";
import Contact from "@/pages/Contact";
import Newsroom from "@/pages/Newsroom";
import Careers from "@/pages/Careers";
import Investors from "@/pages/Investors";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import Cookies from "@/pages/Cookies";
import IPPolicy from "@/pages/IPPolicy";
import Policies from "@/pages/Policies";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/about"} component={About} />
      <Route path={"/products"} component={Products} />
      <Route path={"/capabilities"} component={Capabilities} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/newsroom"} component={Newsroom} />
      <Route path={"/careers"} component={Careers} />
      <Route path={"/investors"} component={Investors} />
      <Route path={"/terms"} component={Terms} />
      <Route path={"/privacy"} component={Privacy} />
      <Route path={"/cookies"} component={Cookies} />
      <Route path={"/ip-policy"} component={IPPolicy} />
      <Route path={"/policies"} component={Policies} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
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
