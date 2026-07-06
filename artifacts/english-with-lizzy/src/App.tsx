import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { SubscriptionProvider } from "@/hooks/use-subscription";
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
import Settings from "@/pages/settings";
import Upgrade from "@/pages/upgrade";
import Favourites from "@/pages/favourites";
import History from "@/pages/history";
import NotFound from "@/pages/not-found";
import ComingSoon from "@/pages/coming-soon";
import PricingPage from "@/pages/pricing";
import AboutPage from "@/pages/about";
import ContactPage from "@/pages/contact";
import FaqPage from "@/pages/faq";
import LegalPage, { getLegalPageBySlug } from "@/pages/legal-page";

const queryClient = new QueryClient();

const ProtectedAppRoute = ({ component: Component, title, description, icon }: { component: any, title?: string, description?: string, icon?: any }) => (
  <ProtectedRoute>
    <AppLayout>
      <Component title={title} description={description} icon={icon} />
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
      <Route path="/pricing" component={PricingPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/faq" component={FaqPage} />
      <Route path="/privacy"><LegalPage title={getLegalPageBySlug("privacy").title} content={getLegalPageBySlug("privacy").content} /></Route>
      <Route path="/terms"><LegalPage title={getLegalPageBySlug("terms").title} content={getLegalPageBySlug("terms").content} /></Route>
      <Route path="/refunds"><LegalPage title={getLegalPageBySlug("refunds").title} content={getLegalPageBySlug("refunds").content} /></Route>
      <Route path="/cookies"><LegalPage title={getLegalPageBySlug("cookies").title} content={getLegalPageBySlug("cookies").content} /></Route>
      <Route path="/accessibility"><LegalPage title={getLegalPageBySlug("accessibility").title} content={getLegalPageBySlug("accessibility").content} /></Route>
      <Route path="/acceptable-use"><LegalPage title={getLegalPageBySlug("acceptable-use").title} content={getLegalPageBySlug("acceptable-use").content} /></Route>
      <Route path="/ai-disclaimer"><LegalPage title={getLegalPageBySlug("ai-disclaimer").title} content={getLegalPageBySlug("ai-disclaimer").content} /></Route>
      <Route path="/status"><LegalPage title={getLegalPageBySlug("status").title} content={getLegalPageBySlug("status").content} /></Route>
      
      {/* Protected App Routes */}
      <Route path="/dashboard"><ProtectedAppRoute component={Dashboard} /></Route>
      <Route path="/generate"><ProtectedAppRoute component={Generate} /></Route>
      <Route path="/resources"><ProtectedAppRoute component={Resources} /></Route>
      <Route path="/resources/:id"><ProtectedAppRoute component={ResourceDetail} /></Route>
      <Route path="/favourites"><ProtectedAppRoute component={Favourites} /></Route>
      <Route path="/history"><ProtectedAppRoute component={History} /></Route>
      <Route path="/settings"><ProtectedAppRoute component={Settings} /></Route>
      <Route path="/upgrade">
  <ProtectedAppRoute component={Upgrade} />
</Route>
      {/* Coming Soon Pages */}
      <Route path="/marketplace"><ProtectedAppRoute component={ComingSoon} title="Marketplace" description="Buy and sell premium teaching resources" /></Route>
      <Route path="/adventure-box"><ProtectedAppRoute component={ComingSoon} title="ESL Adventure Box" description="Monthly interactive ESL adventure kits for your classroom" /></Route>
      <Route path="/certificates"><ProtectedAppRoute component={ComingSoon} title="Printable Certificates" description="Reward your students with beautifully designed certificates" /></Route>
      <Route path="/digital-downloads"><ProtectedAppRoute component={ComingSoon} title="Digital Downloads" description="Access exclusive premium digital teaching content" /></Route>
      <Route path="/community"><ProtectedAppRoute component={ComingSoon} title="Community" description="Connect with other educators worldwide" /></Route>
      <Route path="/ai-assistant"><ProtectedAppRoute component={ComingSoon} title="AI Assistant" description="Your personal AI teaching assistant, available 24/7" /></Route>
      <Route path="/lesson-sharing"><ProtectedAppRoute component={ComingSoon} title="Lesson Sharing" description="Share and discover lessons from the global community" /></Route>
      <Route path="/classroom-hub"><ProtectedAppRoute component={ComingSoon} title="Classroom Hub" description="Manage your classes and students in one place" /></Route>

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
            <SubscriptionProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <Toaster />
            </SubscriptionProvider>
          </AuthProvider>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
