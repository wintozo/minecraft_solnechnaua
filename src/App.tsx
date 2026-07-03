import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import ServerPage from "./components/ServerPage";
import NewsPage from "./components/NewsPage";
import LawsPage from "./components/LawsPage";
import AboutPage from "./components/AboutPage";
import Footer from "./components/Footer";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  const renderPage = () => {
    switch (activeTab) {
      case "home":
        return <HomePage setActiveTab={setActiveTab} />;
      case "server":
        return <ServerPage />;
      case "news":
        return <NewsPage />;
      case "laws":
        return <LawsPage />;
      case "about":
        return <AboutPage />;
      default:
        return <HomePage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-amber-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
