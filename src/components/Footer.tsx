import { Sun, Heart } from "lucide-react";

const SERVER_IP = "DerevnyaSolnechnaya.aternos.me:47810";
const VERSIONS = ["1.19", "1.19.3", "1.19.4", "1.20.3", "1.20.4"];

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-amber-900 text-amber-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-black text-white text-lg leading-tight">Деревня</div>
                <div className="font-black text-amber-400 text-lg leading-tight -mt-1">Солнечная</div>
              </div>
            </div>
            <p className="text-amber-300 text-sm leading-relaxed">
              Уютный Minecraft-сервер с законами, экономикой и живым сообществом.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-black text-white mb-4 text-sm uppercase tracking-widest">Навигация</h3>
            <div className="space-y-2">
              {[
                { id: "home", label: "🏠 Главная" },
                { id: "server", label: "🖥️ Сервер" },
                { id: "news", label: "📰 Новости" },
                { id: "laws", label: "⚖️ Законы" },
                { id: "about", label: "ℹ️ О деревне" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className="block text-amber-300 hover:text-amber-400 text-sm transition-colors font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Server info */}
          <div>
            <h3 className="font-black text-white mb-4 text-sm uppercase tracking-widest">Сервер</h3>
            <div className="space-y-3">
              <div>
                <div className="text-xs text-amber-500 font-bold uppercase tracking-wider mb-1">IP Адрес</div>
                <code className="text-amber-200 font-mono text-sm font-bold">{SERVER_IP}</code>
              </div>
              <div>
                <div className="text-xs text-amber-500 font-bold uppercase tracking-wider mb-2">Версии</div>
                <div className="flex flex-wrap gap-1.5">
                  {VERSIONS.map((v) => (
                    <span key={v} className="bg-amber-800 text-amber-200 text-xs px-2 py-1 rounded-lg font-semibold">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-amber-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-amber-400 text-sm font-medium">
            © 2025 Деревня Солнечная. Все права защищены.
          </div>
          <div className="flex items-center gap-1.5 text-amber-400 text-sm font-medium">
            Сделано с <Heart className="w-4 h-4 text-red-400 fill-red-400" /> для нашего сообщества
          </div>
        </div>
      </div>
    </footer>
  );
}
