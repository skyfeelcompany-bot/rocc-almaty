import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Heart, BookOpen } from "lucide-react";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 md:py-48 overflow-hidden flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Church Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight drop-shadow-lg"
          >
            {t("hero.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto mb-10 drop-shadow-md font-medium"
          >
            {t("hero.subtitle")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/live"
              className="inline-flex h-14 items-center justify-center rounded-full bg-blue-600 px-10 text-base font-bold text-white shadow-lg transition-all hover:bg-blue-500 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              {t("hero.watchLive")}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">{t("about.title")}</h2>
          <p className="text-lg text-slate-600 mb-8">{t("about.vision")}</p>
          <Link to="/about" className="text-blue-600 font-medium hover:underline">
            Узнать больше &rarr;
          </Link>
        </div>
      </section>

      {/* Ministries Grid */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{t("ministries.title")}</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Присоединяйтесь к нашим служениям, чтобы расти духовно, находить новых друзей и служить вместе.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center transition-all duration-300"
            >
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{t("ministries.smallGroups")}</h3>
              <p className="text-slate-600 mb-6 flex-grow">{t("ministries.smallGroupsDesc")}</p>
              <Link to="/ministries" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1">
                Подробнее <span aria-hidden="true">&rarr;</span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center transition-all duration-300"
            >
              <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{t("ministries.youth")}</h3>
              <p className="text-slate-600 mb-6 flex-grow">{t("ministries.youthDesc")}</p>
              <Link to="/ministries" className="text-orange-600 font-semibold hover:text-orange-700 flex items-center gap-1">
                Подробнее <span aria-hidden="true">&rarr;</span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center transition-all duration-300"
            >
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{t("ministries.kids")}</h3>
              <p className="text-slate-600 mb-6 flex-grow">{t("ministries.kidsDesc")}</p>
              <Link to="/ministries" className="text-green-600 font-semibold hover:text-green-700 flex items-center gap-1">
                Подробнее <span aria-hidden="true">&rarr;</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
