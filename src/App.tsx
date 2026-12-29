// import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import { useEffect } from "react";
// import { HelmetProvider } from "react-helmet-async";

// import { HomePage } from "./components/HomePage";
// import { PricingPage } from "./components/PricingPage";
// import TermsPage from "./components/TermsPage";
// import PolicyPage from "./components/PolicyPage";
// import SafeDating from "./components/SafeDating";
// import Contact from "./components/Contact";

// // Global ScrollToTop component
// function ScrollToTop() {
//   const { pathname, hash } = useLocation();

//   useEffect(() => {
//     if (hash) {
//       // Scroll smoothly to section if URL contains hash
//       const element = document.querySelector(hash);
//       if (element) {
//         element.scrollIntoView({ behavior: "smooth" });
//       }
//     } else {
//       // Scroll smoothly to top on normal route change
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   }, [pathname, hash]);

//   return null;
// }

// export default function App() {
//   return (
//      <HelmetProvider>

//         <Router basename="/">
//           {/* Global scroll-to-top handler */}
//           <ScrollToTop />

//           <Routes>
//             <Route path="/" element={<HomePage />} />
//             <Route path="/pricing" element={<PricingPage />} />
//             <Route path="/terms" element={<TermsPage />} />
//             <Route path="/policy" element={<PolicyPage />} />
//             <Route path="/safedatingpolicy" element={<SafeDating />} />
//             <Route path="/contact" element={<Contact />} />

//           </Routes>
//         </Router>
//      </HelmetProvider>
//   );
// }

  import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
  import { useEffect, useState } from "react";
  import { Helmet, HelmetProvider } from "react-helmet-async";
  import { initReferrerSource } from "./utils/referrerSource";

  import { HomePage } from "./components/HomePage";
  import TermsPage from "./components/TermsPage";
  import PolicyPage from "./components/PolicyPage";
  import SafeDating from "./components/SafeDating";
  import Contact from "./components/Contact";
  import ReviewsPage from "./components/ReviewsPage";
  import RegionBlockedPage from "./components/RegionBlockedPage";
  import CookieConsentBanner from "./components/CookieConsentBanner";

  // Scroll handler
  function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, [pathname, hash]);

    return null;
  }

  function RegionGate() {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
      let cancelled = false;

      const checkCountry = async () => {
        try {
          const res = await fetch("https://api.country.is", { cache: "no-store" });
          const data = await res.json();
          const country = (data?.country || "").toUpperCase();
          if (!cancelled && country === "AE" && location.pathname !== "/blocked") {
            navigate(`/blocked?c=${country}`, { replace: true });
          }
        } catch (e) {
          // silent fail — do not block on errors
        }
      };

      checkCountry();
      return () => {
        cancelled = true;
      };
    }, [location.pathname, navigate]);

    return null;
  }

  export default function App() {
    useEffect(() => {
      initReferrerSource();
    }, []);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
      let cancelled = false;
      const finish = () => {
        if (!cancelled) {
          setLoading(false);
        }
      };

      const fontsReady = (document as any).fonts?.ready ?? Promise.resolve();
      Promise.race([
        fontsReady,
        new Promise((resolve) => setTimeout(resolve, 400)),
      ])
        .then(finish)
        .catch(finish);

      const fallback = setTimeout(finish, 600);

      return () => {
        cancelled = true;
        clearTimeout(fallback);
      };
    }, []);

    const isProductionHost =
      typeof window !== "undefined" &&
      (window.location.hostname === "intro-you.com" ||
        window.location.hostname === "www.intro-you.com");

    return (
      <HelmetProvider>
        <Helmet>
          <meta
            name="robots"
            content={isProductionHost ? "index, follow" : "noindex, nofollow"}
          />
        </Helmet>
        {loading && (
          <div
            className="fixed inset-0 flex items-center justify-center bg-white z-50"
            style={{ backgroundColor: "#ffffff", zIndex: 99999 }}
            aria-busy="true"
            aria-live="polite"
          >
            <div className="text-[#820080] text-lg">Loading...</div>
          </div>
        )}
        <Router basename="/">
          <ScrollToTop />
          <RegionGate />

          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* <Route path="/pricing" element={<PricingPage />} /> */}
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/policy" element={<PolicyPage />} />
            <Route path="/safedatingpolicy" element={<SafeDating />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/introyou-reviews" element={<ReviewsPage />} />
            <Route path="/blocked" element={<RegionBlockedPage />} />
          </Routes>
          {/* Cookiebot CMP is now loaded via index.html */}
          {/* <CookieConsentBanner /> */}
        </Router>
      </HelmetProvider>
    );
  }
