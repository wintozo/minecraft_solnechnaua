import { useState } from "react";
import { Copy, Check, Sun, Users, Shield, Sword, Home, Leaf, Pickaxe, Star } from "lucide-react";

const SERVER_IP = "DerevnyaSolnechnaya.aternos.me:47810";
const VERSIONS = ["1.19", "1.19.3", "1.19.4", "1.20.3", "1.20.4"];

const features = [
  {
    icon: <Home className="w-7 h-7" />,
    title: "Жилые кварталы",
    desc: "Построй свой дом и стань частью уютного сообщества Солнечной деревни.",
    color: "from-amber-400 to-orange-400",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Законы и порядок",
    desc: "У нас действует полноценный кодекс законов с мэром, комиссиями и судебной системой.",
    color: "from-blue-400 to-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    icon: <Sword className="w-7 h-7" />,
    title: "Фракции",
    desc: "Вступай во фракцию, защищай деревню или стань частью управляющей элиты.",
    color: "from-red-400 to-rose-500",
    bg: "bg-red-50",
    border: "border-red-200",
  },
  {
    icon: <Leaf className="w-7 h-7" />,
    title: "Фермерство",
    desc: "Выращивай культуры, торгуй ресурсами и наполняй казну деревни.",
    color: "from-green-400 to-emerald-500",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  {
    icon: <Pickaxe className="w-7 h-7" />,
    title: "Шахты",
    desc: "Добывай редкие ресурсы в общественных шахтах и обогащайся честным трудом.",
    color: "from-stone-400 to-stone-600",
    bg: "bg-stone-50",
    border: "border-stone-200",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Сообщество",
    desc: "Дружное сообщество игроков, совместные проекты и ивенты каждую неделю.",
    color: "from-purple-400 to-violet-500",
    bg: "bg-purple-50",
    border: "border-purple-200",
  },
];

const stats = [
  { value: "5+", label: "Версий Java", icon: "☕" },
  { value: "∞", label: "Возможностей", icon: "🌟" },
  { value: "24/7", label: "Онлайн", icon: "⚡" },
  { value: "100%", label: "Бесплатно", icon: "🎁" },
];

export default function HomePage({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SERVER_IP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 pt-28 pb-20 mc-pattern">
        {/* Decorative circles */}
        <div className="absolute top-16 right-10 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-orange-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-amber-800 text-sm font-semibold">Сервер работает</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-amber-900 leading-tight mb-4">
              Деревня
              <br />
              <span className="gradient-text">Солнечная</span>
            </h1>

            <p className="text-lg text-amber-700 mb-8 max-w-lg font-medium leading-relaxed">
              Добро пожаловать в самую уютную Minecraft-деревню! Строй, торгуй, соблюдай законы и стань частью нашего сообщества. ☀️
            </p>

            {/* IP Block */}
            <div className="bg-white rounded-2xl border-2 border-amber-200 p-4 shadow-lg inline-block mb-6 w-full max-w-md">
              <div className="text-xs text-amber-500 font-semibold uppercase tracking-widest mb-1">IP Сервера</div>
              <div className="flex items-center gap-3">
                <code className="flex-1 font-mono text-lg font-bold text-amber-900 break-all">
                  {SERVER_IP}
                </code>
                <button
                  onClick={handleCopy}
                  className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                    copied
                      ? "bg-green-500 text-white scale-110"
                      : "bg-amber-100 text-amber-700 hover:bg-amber-500 hover:text-white"
                  }`}
                  title="Скопировать IP"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Versions */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
              <span className="text-amber-700 text-sm font-semibold self-center">Версии:</span>
              {VERSIONS.map((v) => (
                <span
                  key={v}
                  className="bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm"
                >
                  Java {v}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <button
                onClick={() => setActiveTab("server")}
                className="shine-effect bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-amber-300 transition-all duration-200 hover:scale-105"
              >
                🖥️ Как подключиться
              </button>
              <button
                onClick={() => setActiveTab("laws")}
                className="bg-white hover:bg-amber-50 text-amber-800 font-bold px-8 py-3.5 rounded-xl border-2 border-amber-300 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105"
              >
                ⚖️ Читать законы
              </button>
            </div>
          </div>

          {/* Right sun decoration */}
          <div className="flex-shrink-0 relative">
            <div className="w-56 h-56 lg:w-72 lg:h-72 relative float-anim">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-8 border-amber-200/50 spin-slow" />
              {/* Glow */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 shadow-2xl pulse-glow flex items-center justify-center">
                <Sun className="w-24 h-24 lg:w-32 lg:h-32 text-white drop-shadow-lg" />
              </div>
              {/* Decorative dots */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                <div
                  key={i}
                  className="absolute w-4 h-4 rounded-full bg-amber-400"
                  style={{
                    top: "50%",
                    left: "50%",
                    transform: `rotate(${deg}deg) translateX(120px) translate(-50%, -50%)`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-amber-500 py-8">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl mb-1">{s.icon}</div>
              <div className="text-3xl font-black text-white">{s.value}</div>
              <div className="text-amber-100 text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-amber-500 font-semibold text-sm uppercase tracking-widest mb-3">
              <Star className="w-4 h-4" /> Возможности
            </div>
            <h2 className="text-4xl font-black text-amber-900">Чем живёт деревня?</h2>
            <p className="text-amber-600 mt-3 text-lg max-w-xl mx-auto">
              Солнечная — это не просто сервер, это целая экосистема с законами, экономикой и живым сообществом.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className={`${f.bg} border ${f.border} rounded-2xl p-6 card-hover group`}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${f.color} rounded-xl flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50 mc-pattern">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6 float-anim inline-block">🌞</div>
          <h2 className="text-4xl font-black text-amber-900 mb-4">
            Готов присоединиться?
          </h2>
          <p className="text-amber-700 text-lg mb-8 font-medium">
            Скопируй IP, запусти Minecraft и стань гражданином Солнечной деревни уже сегодня!
          </p>
          <div className="bg-white rounded-2xl border-2 border-amber-300 p-5 inline-block shadow-xl mb-6 w-full max-w-sm">
            <code className="font-mono text-xl font-black text-amber-800">{SERVER_IP}</code>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={handleCopy}
              className="shine-effect bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all hover:scale-105"
            >
              {copied ? "✅ Скопировано!" : "📋 Скопировать IP"}
            </button>
            <button
              onClick={() => setActiveTab("laws")}
              className="bg-white text-amber-800 font-bold px-8 py-3.5 rounded-xl border-2 border-amber-300 hover:bg-amber-50 transition-all hover:scale-105"
            >
              ⚖️ Законы деревни
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
