import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Layout } from "@/components/layout";
import { Home } from "@/pages/home";
import { About } from "@/pages/about";
import { Gallery } from "@/pages/gallery";
import { Impact } from "@/pages/impact";
import { Membership } from "@/pages/membership";
import { Axfw2026 } from "@/pages/axfw2026";
import { Designers } from "@/pages/designers";
import { Schedule } from "@/pages/schedule";
import { Register } from "@/pages/register";
import { Sponsorship } from "@/pages/sponsorship";
import { Summit } from "@/pages/summit";
import { Press } from "@/pages/press";
import { Contact } from "@/pages/contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/impact" component={Impact} />
        <Route path="/membership" component={Membership} />
        <Route path="/axfw2026" component={Axfw2026} />
        <Route path="/designers" component={Designers} />
        <Route path="/schedule" component={Schedule} />
        <Route path="/register" component={Register} />
        <Route path="/sponsorship" component={Sponsorship} />
        <Route path="/summit" component={Summit} />
        <Route path="/press" component={Press} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
