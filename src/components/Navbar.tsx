import { useState } from "react";
import { Menu, X, Sun } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const tabs = [
  { id: "home", label: "🏠 Главная" },
  { id: "server", label: "🖥️ Сервер" },
  { id: "news", label: "📰 Новости" },
  { id: "laws", label: "⚖️ Законы" },
  { id: "about", label: "ℹ️ О деревне" },
];

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-amber-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActiveTab("home")}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Sun className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="font-black text-amber-900 text-lg leading-tight">Деревня</div>
            <div className="font-black text-amber-500 text-lg leading-tight -mt-1">Солнечная</div>
          </div>
        </div>

        {/* Desktop tabs */}
        <div className="hidden md:flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 relative ${
                activeTab === tab.id
                  ? "bg-amber-500 text-white shadow-md"
                  : "text-amber-800 hover:bg-amber-100 hover:text-amber-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-amber-100 text-amber-800 hover:bg-amber-200 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-amber-100 px-4 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg font-semibold text-sm transition-all duration-200 mt-1 ${
                activeTab === tab.id
                  ? "bg-amber-500 text-white"
                  : "text-amber-800 hover:bg-amber-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
