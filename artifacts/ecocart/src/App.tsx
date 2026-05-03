import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import Calculator from "@/pages/Calculator";
import Register from "@/pages/Register";
import Contact from "@/pages/Contact";

const queryClient = new QueryClient();

function NotFound() {
  return (
    <main style={{ padding: "6rem 1.25rem", textAlign: "center" }}>
      <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🌿</div>
      <h1 style={{ color: "hsl(148 40% 12%)", fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
        Page Not Found
      </h1>
      <p style={{ color: "hsl(148 20% 40%)", marginBottom: "1.5rem" }}>
        The page you are looking for doesn't exist.
      </p>
      <a href="/" className="btn-eco">Return Home</a>
    </main>
  );
}

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/"            component={Home}       />
        <Route path="/products"    component={Products}   />
        <Route path="/calculator"  component={Calculator} />
        <Route path="/register"    component={Register}   />
        <Route path="/contact"     component={Contact}    />
        <Route                     component={NotFound}   />
      </Switch>
      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
