import { useState } from "react";
import { Copy, Check, Monitor, Wifi, Package, ChevronRight, AlertCircle } from "lucide-react";

const SERVER_IP = "DerevnyaSolnechnaya.aternos.me:47810";
const VERSIONS = ["1.19", "1.19.3", "1.19.4", "1.20.3", "1.20.4"];

const steps = [
  {
    num: "01",
    icon: "☕",
    title: "Запусти Minecraft Java Edition",
    desc: "Убедись, что у тебя установлена версия Java Edition. Bedrock Edition не поддерживается.",
    note: null,
  },
  {
    num: "02",
    icon: "🌐",
    title: "Выбери нужную версию",
    desc: "В лаунчере выбери одну из поддерживаемых версий: 1.19, 1.19.3, 1.19.4, 1.20.3 или 1.20.4.",
    note: "Рекомендуем 1.20.4 для лучшей совместимости",
  },
  {
    num: "03",
    icon: "🖥️",
    title: "Нажми «Сетевая игра»",
    desc: "В главном меню выбери «Сетевая игра» → «Добавить сервер».",
    note: null,
  },
  {
    num: "04",
    icon: "📋",
    title: "Введи IP-адрес",
    desc: `Введи адрес сервера: ${SERVER_IP}`,
    note: "Порт 47810 уже указан в адресе",
  },
  {
    num: "05",
    icon: "🚀",
    title: "Подключайся!",
    desc: "Нажми «Готово», выбери сервер в списке и нажми «Подключиться». Добро пожаловать в Деревню Солнечную!",
    note: null,
  },
];

const versionColors: Record<string, string> = {
  "1.19": "bg-green-100 border-green-300 text-green-800",
  "1.19.3": "bg-blue-100 border-blue-300 text-blue-800",
  "1.19.4": "bg-purple-100 border-purple-300 text-purple-800",
  "1.20.3": "bg-orange-100 border-orange-300 text-orange-800",
  "1.20.4": "bg-amber-100 border-amber-300 text-amber-800",
};

const serverInfo = [
  { icon: "🖥️", label: "Тип сервера", value: "Java Edition" },
  { icon: "🌐", label: "IP адрес", value: "DerevnyaSolnechnaya.aternos.me" },
  { icon: "🔌", label: "Порт", value: "47810" },
  { icon: "⚡", label: "Платформа", value: "Aternos" },
  { icon: "🗺️", label: "Режим", value: "Выживание + RPG" },
  { icon: "🌍", label: "Язык", value: "Русский" },
];

export default function ServerPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SERVER_IP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 rounded-full px-4 py-1.5 mb-4">
            <Wifi className="w-4 h-4 text-amber-600" />
            <span className="text-amber-800 text-sm font-semibold">Подключение к серверу</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-amber-900 mb-4">
            🖥️ Информация о сервере
          </h1>
          <p className="text-amber-600 text-lg max-w-xl mx-auto font-medium">
            Всё, что нужно знать для подключения к Деревне Солнечной
          </p>
        </div>

        {/* Main IP card */}
        <div className="bg-white rounded-3xl border-2 border-amber-200 shadow-xl p-8 mb-10 text-center pulse-glow">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Monitor className="w-6 h-6 text-amber-500" />
            <span className="text-amber-500 font-bold text-sm uppercase tracking-widest">IP Сервера</span>
          </div>
          <div className="text-3xl lg:text-5xl font-black font-mono text-amber-900 mb-6 break-all">
            {SERVER_IP}
          </div>
          <button
            onClick={handleCopy}
            className={`inline-flex items-center gap-2 font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 hover:scale-105 shadow-lg ${
              copied
                ? "bg-green-500 text-white"
                : "bg-amber-500 hover:bg-amber-600 text-white"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" /> Скопировано!
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" /> Скопировать IP
              </>
            )}
          </button>
        </div>

        {/* Grid: versions + server info */}
        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          {/* Versions */}
          <div className="bg-white rounded-2xl border border-amber-200 shadow-md p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold text-amber-900">Поддерживаемые версии</h2>
            </div>
            <div className="space-y-3">
              {VERSIONS.map((v) => (
                <div
                  key={v}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl border-2 ${versionColors[v]}`}
                >
                  <div className="font-bold">☕ Minecraft Java {v}</div>
                  <div className="flex items-center gap-1 text-sm font-semibold">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    Работает
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3">
              <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-amber-700 text-sm">
                <strong>Только Java Edition!</strong> Bedrock (мобильная/Windows 10) версия не поддерживается.
              </p>
            </div>
          </div>

          {/* Server info */}
          <div className="bg-white rounded-2xl border border-amber-200 shadow-md p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white text-lg">
                📋
              </div>
              <h2 className="text-xl font-bold text-amber-900">Характеристики</h2>
            </div>
            <div className="space-y-3">
              {serverInfo.map((info, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 border-b border-amber-100 last:border-0">
                  <div className="flex items-center gap-2 text-amber-700 font-medium text-sm">
                    <span>{info.icon}</span>
                    {info.label}
                  </div>
                  <div className="font-bold text-amber-900 text-sm">{info.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How to connect steps */}
        <div className="bg-white rounded-3xl border border-amber-200 shadow-md p-8 mb-10">
          <h2 className="text-2xl font-black text-amber-900 mb-8 text-center">
            📖 Как подключиться — пошагово
          </h2>
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 flex-1 bg-amber-200 mt-2 mb-0 min-h-[20px]" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-400 tracking-widest">ШАГ {step.num}</span>
                  </div>
                  <h3 className="text-lg font-bold text-amber-900 mb-1">{step.title}</h3>
                  <p className="text-amber-700 text-sm leading-relaxed">{step.desc}</p>
                  {step.note && (
                    <div className="mt-2 inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
                      <ChevronRight className="w-3 h-3 text-amber-500" />
                      <span className="text-amber-700 text-xs font-medium">{step.note}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final note */}
        <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-8 text-center text-white shadow-xl">
          <div className="text-5xl mb-4">☀️</div>
          <h2 className="text-2xl font-black mb-3">Увидимся на сервере!</h2>
          <p className="text-amber-100 font-medium mb-4">
            Если возникнут вопросы — напиши в чат сервера. Администрация Солнечной всегда рада помочь!
          </p>
          <code className="bg-white/20 backdrop-blur rounded-xl px-6 py-3 text-lg font-mono font-black">
            {SERVER_IP}
          </code>
        </div>

      </div>
    </div>
  );
}
