import { useState } from "react";
import { ChevronDown, ChevronUp, Scale, Shield, BookOpen, AlertTriangle } from "lucide-react";
import { laws, chapters } from "../data/laws";

const chapterIcons: Record<number, string> = {
  1: "🏛️",
  2: "📜",
  3: "💰",
  4: "🌿",
  5: "🛡️",
  6: "⚖️",
};

const chapterColors: Record<number, { bg: string; border: string; badge: string; icon: string }> = {
  1: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-700 border-red-200", icon: "bg-red-500" },
  2: { bg: "bg-blue-50", border: "border-blue-200", badge: "bg-blue-100 text-blue-700 border-blue-200", icon: "bg-blue-500" },
  3: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-100 text-amber-700 border-amber-200", icon: "bg-amber-500" },
  4: { bg: "bg-green-50", border: "border-green-200", badge: "bg-green-100 text-green-700 border-green-200", icon: "bg-green-500" },
  5: { bg: "bg-orange-50", border: "border-orange-200", badge: "bg-orange-100 text-orange-700 border-orange-200", icon: "bg-orange-500" },
  6: { bg: "bg-purple-50", border: "border-purple-200", badge: "bg-purple-100 text-purple-700 border-purple-200", icon: "bg-purple-500" },
};

function LawCard({ law }: { law: (typeof laws)[0] }) {
  const [open, setOpen] = useState(false);
  const colors = chapterColors[law.chapter];

  return (
    <div className={`rounded-2xl border-2 ${colors.border} overflow-hidden shadow-sm card-hover`}>
      {/* Header */}
      <button
        className={`w-full text-left px-6 py-5 flex items-start justify-between gap-4 ${colors.bg} hover:brightness-95 transition-all`}
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <div className={`${colors.icon} w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white text-lg shadow-sm`}>
            {chapterIcons[law.chapter]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${colors.badge}`}>
                Глава {law.chapter}
              </span>
              <span className="text-xs text-gray-500 font-semibold">СолКОРф</span>
            </div>
            <div className="font-black text-gray-900 text-lg leading-tight">
              {law.article} <span className="font-semibold text-gray-600">{law.articleTitle}</span>
            </div>
          </div>
        </div>
        <div className="flex-shrink-0 mt-1">
          {open ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </div>
      </button>

      {/* Body */}
      {open && (
        <div className="bg-white px-6 py-5 border-t border-gray-100">
          {/* Points */}
          <div className="space-y-3 mb-5">
            {law.points.map((point, i) => (
              <p
                key={i}
                className={`text-gray-700 text-sm leading-relaxed ${
                  point.startsWith("—") ? "pl-4 text-gray-600" : ""
                }`}
              >
                {point}
              </p>
            ))}
          </div>

          {/* Punishment table (art 5) */}
          {law.punishmentTable && law.punishmentTable.length > 0 && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <span className="font-bold text-gray-800 text-sm">Таблица наказаний:</span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-4 py-3 font-bold text-gray-700">Действие</th>
                      <th className="text-left px-4 py-3 font-bold text-gray-700">Наказание</th>
                    </tr>
                  </thead>
                  <tbody>
                    {law.punishmentTable.map((row, i) => (
                      <tr key={i} className={`border-b border-gray-100 last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                        <td className="px-4 py-3 text-gray-700">{row.action}</td>
                        <td className="px-4 py-3 font-semibold text-red-700">{row.penalty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Punishment */}
          {law.punishment.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-red-600" />
                <span className="font-bold text-red-800 text-sm">Наказание:</span>
              </div>
              <ul className="space-y-2">
                {law.punishment.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-red-700 text-sm">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function LawsPage() {
  const [activeChapter, setActiveChapter] = useState<number | "all">("all");

  const filteredLaws = activeChapter === "all"
    ? laws
    : laws.filter((l) => l.chapter === activeChapter);

  const groupedByChapter = chapters.map((ch) => ({
    ...ch,
    laws: filteredLaws.filter((l) => l.chapter === ch.id),
  })).filter((ch) => ch.laws.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 rounded-full px-4 py-1.5 mb-4">
            <Scale className="w-4 h-4 text-amber-600" />
            <span className="text-amber-800 text-sm font-semibold">Конституция Республики</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-amber-900 mb-4">
            ⚖️ Законы Деревни
          </h1>
          <p className="text-amber-600 text-lg max-w-xl mx-auto font-medium">
            Солнечный Конституционный Кодекс Республики (СолКОРф) — официальный свод законов нашей деревни.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-100 border-2 border-amber-300 rounded-2xl p-5 mb-8 flex items-start gap-4">
          <BookOpen className="w-6 h-6 text-amber-700 mt-0.5 flex-shrink-0" />
          <div>
            <div className="font-bold text-amber-900 mb-1">📌 Незнание закона не освобождает от ответственности</div>
            <div className="text-amber-800 text-sm leading-relaxed">
              Каждый житель деревни обязан ознакомиться с данным кодексом. Нарушение любой из статей влечёт соответствующее наказание, вынесенное комиссией или мэром.
            </div>
          </div>
        </div>

        {/* Chapter filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveChapter("all")}
            className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all border-2 ${
              activeChapter === "all"
                ? "bg-amber-500 border-amber-500 text-white shadow-md"
                : "bg-white border-amber-200 text-amber-800 hover:bg-amber-50"
            }`}
          >
            📚 Все главы
          </button>
          {chapters.map((ch) => {
            const colors = chapterColors[ch.id];
            return (
              <button
                key={ch.id}
                onClick={() => setActiveChapter(ch.id)}
                className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all border-2 ${
                  activeChapter === ch.id
                    ? `${colors.badge} shadow-md`
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {chapterIcons[ch.id]} Глава {ch.id}
              </button>
            );
          })}
        </div>

        {/* Laws grouped by chapter */}
        <div className="space-y-8">
          {groupedByChapter.map((ch) => (
            <div key={ch.id}>
              {/* Chapter header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl ${chapterColors[ch.id].icon} flex items-center justify-center text-white text-lg shadow-sm`}>
                  {ch.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Глава {ch.id}</div>
                  <h2 className="text-xl font-black text-gray-900">{ch.subtitle}</h2>
                </div>
                <div className="flex-1 h-px bg-gray-200 ml-2" />
                <div className="text-sm text-gray-400 font-medium">{ch.laws.length} {ch.laws.length === 1 ? "статья" : "статьи"}</div>
              </div>

              {/* Laws */}
              <div className="space-y-3">
                {ch.laws.map((law) => (
                  <LawCard key={law.id} law={law} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="mt-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-8 text-center text-white shadow-xl">
          <div className="text-4xl mb-3">⚖️</div>
          <h2 className="text-xl font-black mb-2">Республика Солнечная</h2>
          <p className="text-amber-100 text-sm leading-relaxed max-w-lg mx-auto">
            Данный кодекс является основным нормативным документом. Все решения принимаются мэром и уполномоченными комиссиями на основании настоящего кодекса.
          </p>
        </div>

      </div>
    </div>
  );
}
