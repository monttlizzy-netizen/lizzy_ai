import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { ThemeProvider } from "next-themes";
import { ProtectedRoute } from "@/components/protected-route";
import { AppLayout } from "@/components/layout/app-layout";

import Landing from "@/pages/landing";
import Login from "@/pages/login";
import Register from "@/pages/register";
import ForgotPassword from "@/pages/forgot-password";
import Dashboard from "@/pages/dashboard";
import Generate from "@/pages/generate";
import Resources from "@/pages/resources";
import ResourceDetail from "@/pages/resource-detail";
import Marketplace from "@/pages/marketplace";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

// Wrapper for protected dashboard routes that need the AppLayout
const ProtectedAppRoute = ({ component: Component }: { component: any }) => (
  <ProtectedRoute>
    <AppLayout>
      <Component />
    </AppLayout>
  </ProtectedRoute>
);

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      
      {/* Protected App Routes */}
      <Route path="/dashboard"><ProtectedAppRoute component={Dashboard} /></Route>
      <Route path="/generate"><ProtectedAppRoute component={Generate} /></Route>
      <Route path="/resources"><ProtectedAppRoute component={Resources} /></Route>
      <Route path="/resources/:id"><ProtectedAppRoute component={ResourceDetail} /></Route>
      <Route path="/marketplace"><ProtectedAppRoute component={Marketplace} /></Route>
      <Route path="/certificates"><ProtectedAppRoute component={Marketplace} /></Route>
      <Route path="/adventure-box"><ProtectedAppRoute component={Marketplace} /></Route>
      <Route path="/settings"><ProtectedAppRoute component={Settings} /></Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <TooltipProvider>
          <AuthProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </AuthProvider>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;