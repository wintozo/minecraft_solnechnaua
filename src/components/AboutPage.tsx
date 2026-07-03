import { Sun, Heart, Gavel, Map, Star, Award, Zap, Shield, Image as ImageIcon } from "lucide-react";

const timeline = [
  {
    icon: "🌱",
    title: "Основание",
    desc: "Зарождение Деревни Солнечной, прообразом которой стала реальная деревня в Донецкой области. Были заложены первые дома и улицы.",
    color: "bg-green-500",
  },
  {
    icon: "⚔️",
    title: "Тяжёлые времена",
    desc: "Деревня пережила страшные нападения, рейды и разрушения. Враги пытались стереть её с лица земли, но дух жителей не был сломлен.",
    color: "bg-red-500",
  },
  {
    icon: "🛡️",
    title: "Защита и восстановление",
    desc: "Наши лучшие защитники отстояли независимость. Началось масштабное восстановление разрушенной инфраструктуры.",
    color: "bg-blue-500",
  },
  {
    icon: "📜",
    title: "Закон и порядок",
    desc: "Был принят Солнечный Конституционный Кодекс Республики (СолКОРф), установивший четкие правила жизни и суровые наказания за саботаж.",
    color: "bg-amber-500",
  },
  {
    icon: "☀️",
    title: "Сегодня",
    desc: "Восставшая из пепла, Деревня Солнечная продолжает жить, строиться и процветать!",
    color: "bg-orange-500",
  },
];

const roles = [
  { 
    icon: "🏠", 
    title: "Коренной житель", 
    desc: "Полноправный гражданин Республики. Имеет паспорт, доступ к банковской системе и право голоса в важных вопросах деревни.", 
    color: "from-amber-500 to-orange-600" 
  },
  { 
    icon: "🪴", 
    title: "Поселенец", 
    desc: "Новичок, который только начинает свой путь. Проходит испытательный срок, обживается и готовится стать Коренным жителем.", 
    color: "from-green-400 to-emerald-500" 
  },
  { 
    icon: "🌾", 
    title: "Фермер", 
    desc: "Кормилец деревни. Занимается выращиванием культур, разведением скота и наполнением продовольственных складов Солнечной.", 
    color: "from-yellow-400 to-orange-400" 
  },
  { 
    icon: "🏗️", 
    title: "Строитель", 
    desc: "Архитектор нашего уюта. Возводит общественные здания, жилые дома и следит за эстетическим обликом улиц и площадей.", 
    color: "from-blue-400 to-cyan-500" 
  },
];

const values = [
  { icon: <Heart className="w-6 h-6" />, title: "Сплочённость", desc: "Мы выстояли в тёмные времена благодаря тому, что стояли друг за друга горой.", color: "text-red-500 bg-red-100" },
  { icon: <Sun className="w-6 h-6" />, title: "Справедливость", desc: "Законы одинаковы для всех. Порядок — залог нашего мирного будущего.", color: "text-amber-500 bg-amber-100" },
  { icon: <Shield className="w-6 h-6" />, title: "Безопасность", desc: "Мы готовы защищать свой дом от любых угроз и рейдов.", color: "text-blue-500 bg-blue-100" },
  { icon: <Gavel className="w-6 h-6" />, title: "Закон", desc: "Мы живем по конституции СолКОРф, где чётко прописаны все права и обязанности.", color: "text-purple-500 bg-purple-100" },
  { icon: <Map className="w-6 h-6" />, title: "Возрождение", desc: "Мы постоянно отстраиваем и улучшаем нашу деревню после былых разрушений.", color: "text-green-500 bg-green-100" },
  { icon: <Zap className="w-6 h-6" />, title: "Свобода", desc: "Республика, где голос каждого жителя имеет значение.", color: "text-orange-500 bg-orange-100" },
];

const defenders = ["MARKO5", "MARKO67", "retredp", "zheny367"];

const gallery = [
  "https://imgfy.ru/ib/1w6okUy3HPjnj6Y_1783095630.webp",
  "https://imgfy.ru/ib/5vxfwT1dudYGYyU_1783095692.webp",
  "https://imgfy.ru/ib/RGsJMwZ6VhjrFoj_1783095739.webp"
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 rounded-full px-4 py-1.5 mb-4">
            <Star className="w-4 h-4 text-amber-600" />
            <span className="text-amber-800 text-sm font-semibold">О нас</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-amber-900 mb-4">
            ☀️ О Деревне Солнечной
          </h1>
          <p className="text-amber-600 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Уникальный Minecraft-сервер с полноценной системой управления. Но за красивым фасадом стоит тяжёлая история борьбы и выживания.
          </p>
        </div>

        {/* Lore / Mission */}
        <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-10 text-white text-center mb-16 shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -top-10 text-9xl opacity-10 pointer-events-none">⚔️</div>
          <div className="absolute -left-10 -bottom-10 text-9xl opacity-10 pointer-events-none">🛡️</div>
          <div className="relative z-10">
            <div className="text-5xl mb-5 float-anim inline-block">🌅</div>
            <h2 className="text-3xl font-black mb-4">Наша история: Сквозь огонь</h2>
            <p className="text-amber-50 text-lg leading-relaxed max-w-3xl mx-auto font-medium">
              Деревня Солнечная — это поселение в Донецкой области. В прошлом наша деревня пережила самые тёмные времена: жестокие нападения, вражеские рейды и масштабные разрушения инфраструктуры. 
              Но благодаря нерушимой стойкости и мужеству наших жителей, мы не сдались. Мы отстроили свой дом заново из пепла и стали ещё сильнее. 
              Теперь это маленькая, но гордая Республика!
            </p>
          </div>
        </div>

        {/* Defenders Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-amber-900 mb-2">⚔️ Лучшие защитники</h2>
            <p className="text-amber-600 font-medium">Герои, отстоявшие деревню в её самые тяжёлые времена</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
            {defenders.map((hero, i) => (
              <div key={i} className="bg-white border-2 border-amber-200 rounded-2xl px-6 py-4 flex items-center gap-3 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all">
                <Shield className="w-8 h-8 text-amber-500 drop-shadow-sm" />
                <span className="font-black text-amber-900 text-xl">{hero}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-amber-900 mb-2 flex items-center justify-center gap-3">
              <ImageIcon className="w-8 h-8 text-amber-500" />
              Галерея Деревни
            </h2>
            <p className="text-amber-600 font-medium">Как выглядят улицы Солнечной сегодня</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gallery.map((src, i) => (
              <div key={i} className="rounded-3xl overflow-hidden shadow-xl border-4 border-white group relative aspect-video bg-amber-100">
                <img 
                  src={src} 
                  alt={`Вид деревни Солнечная ${i + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div className="text-white font-bold text-lg flex items-center gap-2">
                    <Sun className="w-5 h-5 text-amber-400" />
                    Солнечная
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-amber-900 mb-2">📖 Хронология</h2>
            <p className="text-amber-600 font-medium">От основания до процветающей Республики</p>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-6 top-0 bottom-0 w-1 bg-amber-200 hidden md:block rounded-full" />
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6 group relative">
                  <div className={`flex-shrink-0 w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg border-2 border-white group-hover:scale-110 transition-transform z-10`}>
                    {item.icon}
                  </div>
                  <div className="flex-1 bg-white rounded-2xl border-2 border-amber-100 p-6 shadow-sm group-hover:border-amber-300 transition-colors">
                    <h3 className="font-black text-gray-900 text-xl mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-amber-900 mb-2">💎 Наши ценности</h2>
            <p className="text-amber-600 font-medium">То, на чём стоит Деревня Солнечная</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm card-hover">
                <div className={`w-12 h-12 ${v.color} rounded-xl flex items-center justify-center mb-4`}>
                  {v.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Roles */}
        <div className="mb-14">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-amber-900 mb-2">👥 Роли и статусы</h2>
            <p className="text-amber-600 font-medium">Кем можно стать в Деревне Солнечной</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roles.map((role, i) => (
              <div key={i} className="bg-white rounded-3xl border-2 border-amber-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className={`h-3 bg-gradient-to-r ${role.color}`} />
                <div className="p-8 flex gap-5">
                  <div className="text-5xl bg-amber-50 w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-amber-100">
                    {role.icon}
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 text-2xl mb-2">{role.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{role.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join CTA */}
        <div className="bg-white rounded-3xl border-2 border-amber-200 p-10 text-center shadow-xl">
          <div className="text-5xl mb-5">🏡</div>
          <h2 className="text-3xl font-black text-amber-900 mb-4">Стань частью нашей истории!</h2>
          <p className="text-amber-700 text-lg mb-6 font-medium max-w-xl mx-auto leading-relaxed">
            Заходи на сервер, получи статус Поселенца и помоги нам делать Республику ещё лучше.
          </p>
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-amber-50 border-2 border-amber-200 rounded-2xl px-6 py-4">
            <Award className="w-8 h-8 text-amber-600 hidden sm:block" />
            <div className="text-center sm:text-left">
              <div className="text-xs text-amber-500 font-bold uppercase tracking-wider">IP Сервера</div>
              <code className="font-mono font-black text-amber-900 text-lg sm:text-xl break-all">DerevnyaSolnechnaya.aternos.me:47810</code>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
