import { lazy, Suspense } from "react";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { store } from "@/store";
import Layout from "@/components/layout/Layout";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import PageLoader from "@/components/common/PageLoader";
import NotFound from "./pages/NotFound.tsx";

const StellarLanding = lazy(() => import("./pages/StellarLanding"));
const Home = lazy(() => import("./pages/Home"));
const Launches = lazy(() => import("./pages/Launches"));
const LaunchDetail = lazy(() => import("./pages/LaunchDetail"));
const Agencies = lazy(() => import("./pages/Agencies"));
const Astronauts = lazy(() => import("./pages/Astronauts"));
const Watchlist = lazy(() => import("./pages/Watchlist"));

const wrap = (node: React.ReactNode) => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>{node}</Suspense>
  </ErrorBoundary>
);

const App = () => (
  <Provider store={store}>
    <TooltipProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/landing" element={wrap(<StellarLanding />)} />
          <Route element={<Layout />}>
            <Route path="/" element={wrap(<Home />)} />
            <Route path="/launches" element={wrap(<Launches />)} />
            <Route path="/launches/:id" element={wrap(<LaunchDetail />)} />
            <Route path="/agencies" element={wrap(<Agencies />)} />
            <Route path="/astronauts" element={wrap(<Astronauts />)} />
            <Route path="/watchlist" element={wrap(<Watchlist />)} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </Provider>
);

export default App;
