import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Users, Heart, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Ministries() {
  const { t } = useTranslation();

  const ministries = [
    {
      id: "small-groups",
      title: t("ministries.smallGroups"),
      desc: t("ministries.smallGroupsDesc"),
      icon: <Users className="w-6 h-6" />,
      color: "text-blue-600 bg-blue-100",
      schedule: "Среда / Четверг, 19:00",
      image: "https://images.unsplash.com/photo-1529156069898-49953eb1b5ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "youth",
      title: t("ministries.youth"),
      desc: t("ministries.youthDesc"),
      icon: <Heart className="w-6 h-6" />,
      color: "text-orange-600 bg-orange-100",
      schedule: "Суббота, 18:00",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "kids",
      title: t("ministries.kids"),
      desc: t("ministries.kidsDesc"),
      icon: <BookOpen className="w-6 h-6" />,
      color: "text-green-600 bg-green-100",
      schedule: "Воскресенье, 10:00 и 11:45",
      image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Hero Header */}
      <div className="bg-white border-b border-slate-200 pt-20 pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            {t("ministries.title")}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Мы верим, что церковь — это не просто здание, а семья. Найдите свое место для духовного роста, общения и служения вместе с нами.
          </motion.p>
        </div>
      </div>

      {/* Ministries List */}
      <div className="container mx-auto px-4 -mt-10 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ministries.map((ministry, index) => (
            <motion.div
              key={ministry.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-3xl shadow-lg shadow-slate-200/50 overflow-hidden flex flex-col group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <img 
                  src={ministry.image} 
                  alt={ministry.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute top-4 left-4 z-20 w-12 h-12 rounded-2xl flex items-center justify-center shadow-md ${ministry.color}`}>
                  {ministry.icon}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{ministry.title}</h3>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">{ministry.desc}</p>
                
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Расписание</p>
                    <p className="text-slate-900 font-semibold">{ministry.schedule}</p>
                  </div>
                  <Link 
                    to="/contacts" 
                    className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
