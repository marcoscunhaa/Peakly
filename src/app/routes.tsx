import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Homepage } from "./pages/Homepage";
import { ProductPage } from "./pages/ProductPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { SearchResults } from "./pages/SearchResults";
import { Insights } from "./pages/Insights";
import { NotFound } from "./pages/NotFound";
import { AboutUs } from "./pages/AboutUs";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsOfService } from "./pages/TermsOfService";
import { AffiliateDisclosure } from "./pages/AffiliateDisclosure";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Homepage },
      { path: "product/:id", Component: ProductPage },
      { path: "admin", Component: AdminDashboard },
      { path: "products", Component: SearchResults },
      { path: "search", Component: SearchResults },
      { path: "insights", Component: Insights },
      { path: "about", Component: AboutUs },
      { path: "privacy", Component: PrivacyPolicy },
      { path: "terms", Component: TermsOfService },
      { path: "affiliate-disclosure", Component: AffiliateDisclosure },
      { path: "*", Component: NotFound },
    ],
  },
]);
