import { Newspaper, Calendar, Clock, MapPin, Building } from "lucide-react";

const newsItems = [
  {
    id: 1,
    date: "03.07.2026",
    time: "19:27",
    title: "🚧 Начинается строительство дома по адресу «Улица Шахтёрская, 13»",
    desc: "Мэрия Деревни Солнечной сообщает о начале строительных работ на участке по адресу Улица Шахтёрская, дом 13. Проект включает возведение жилого дома с подземным хранилищем и зоной для фермерства на прилегающей территории. Строительство будет вестись под контролем санитарно-строительной инспекции согласно Статье 3.1 СолКОРф.",
    category: "Строительство",
    icon: "🏗️",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
];

const categories = [
  { name: "Строительство", color: "bg-blue-100 text-blue-700 border-blue-200" },
  { name: "Законы", color: "bg-purple-100 text-purple-700 border-purple-200" },
  { name: "События", color: "bg-green-100 text-green-700 border-green-200" },
  { name: "Объявления", color: "bg-amber-100 text-amber-700 border-amber-200" },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 rounded-full px-4 py-1.5 mb-4">
            <Newspaper className="w-4 h-4 text-amber-600" />
            <span className="text-amber-800 text-sm font-semibold">Свежие новости</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-amber-900 mb-4">
            📰 Новости недели
          </h1>
          <p className="text-amber-600 text-lg max-w-xl mx-auto font-medium">
            Главные события и объявления Деревни Солнечной
          </p>
        </div>

        {/* Category tags */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((cat, i) => (
            <span
              key={i}
              className={`text-xs font-bold px-3 py-1.5 rounded-full border ${cat.color}`}
            >
              {cat.name}
            </span>
          ))}
        </div>

        {/* News list */}
        <div className="space-y-6">
          {newsItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-6">📭</div>
              <h2 className="text-2xl font-bold text-amber-800 mb-2">Новостей пока нет</h2>
              <p className="text-amber-600">Следите за обновлениями!</p>
            </div>
          ) : (
            newsItems.map((news) => (
              <article
                key={news.id}
                className={`${news.bg} border-2 ${news.border} rounded-3xl overflow-hidden card-hover shadow-md`}
              >
                {/* Top accent */}
                <div className={`h-2 bg-gradient-to-r ${news.color}`} />

                <div className="p-6 lg:p-8">
                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center gap-2 text-amber-600 text-sm font-medium">
                      <Calendar className="w-4 h-4" />
                      {news.date}
                    </div>
                    <div className="flex items-center gap-2 text-amber-600 text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      {news.time}
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-700">
                      {news.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mb-4 leading-tight">
                    {news.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-700 leading-relaxed text-base lg:text-lg">
                    {news.desc}
                  </p>

                  {/* Address badge */}
                  <div className="mt-6 inline-flex items-center gap-3 bg-white border-2 border-amber-200 rounded-xl px-5 py-3 shadow-sm">
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-white">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-amber-500 font-bold uppercase tracking-wider">Адрес</div>
                      <div className="font-bold text-amber-900 text-lg">Улица Шахтёрская, д. 13</div>
                    </div>
                    <div className="w-px h-10 bg-amber-200 mx-2" />
                    <div className="flex items-center gap-2">
                      <Building className="w-5 h-5 text-amber-500" />
                      <span className="font-semibold text-amber-700">Жилой дом</span>
                    </div>
                  </div>
                </div>

                {/* Footer of card */}
                <div className="px-6 lg:px-8 py-4 bg-white/50 border-t border-amber-100 flex items-center justify-between">
                  <span className="text-amber-500 text-sm font-semibold">🏷️ #{news.category.toLowerCase()}</span>
                  <span className="text-amber-400 text-sm font-medium">Опубликовано мэрией</span>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Weekly stats */}
        <div className="mt-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-8 text-white shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Newspaper className="w-6 h-6" />
                <h3 className="text-xl font-black">Новости за неделю</h3>
              </div>
              <p className="text-amber-100 text-sm">
                Подписывайся на новости в игре, чтобы быть в курсе всех строек, событий и указов мэрии!
              </p>
            </div>
            <div className="text-center bg-white/20 backdrop-blur rounded-2xl px-8 py-5">
              <div className="text-3xl font-black">{newsItems.length}</div>
              <div className="text-amber-100 text-xs font-bold uppercase tracking-wider mt-1">Новостей</div>
            </div>
          </div>
        </div>

        {/* Subscribe hint */}
        <div className="mt-8 text-center">
          <p className="text-amber-500 text-sm font-medium">
            💡 Новости также публикуются в чате сервера. Заходи на сервер, чтобы быть в курсе всего первым!
          </p>
        </div>

      </div>
    </div>
  );
}
