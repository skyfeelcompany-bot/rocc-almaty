import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { useState, useEffect } from "react";

export default function Announcements() {
  const { t } = useTranslation();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await fetch("/api/announcements");
        if (res.ok) {
          const data = await res.json();
          setAnnouncements(data);
        }
      } catch (error) {
        console.error("Failed to fetch announcements", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnnouncements();
  }, []);

  // Fallback data if DB is empty
  const mockAnnouncements = [
    {
      id: "mock-1",
      title: "Пасхальное богослужение",
      date: "2026-04-12T00:00:00.000Z",
      content: "Приглашаем всех на праздничное богослужение, посвященное Светлому Христову Воскресению. Начало в 10:00 и 11:45.",
    },
    {
      id: "mock-2",
      title: "Выезд молодежи в горы",
      date: "2026-03-14T00:00:00.000Z",
      content: "Собираемся в 9:00 у здания церкви. С собой иметь удобную обувь, перекус и хорошее настроение!",
    },
    {
      id: "mock-3",
      title: "Семинар по изучению Библии",
      date: "2026-03-21T00:00:00.000Z",
      content: "Тема: 'Как читать Послания апостола Павла'. Спикер: пастор церкви. Вход свободный.",
    },
  ];

  const displayAnnouncements = announcements.length > 0 ? announcements : mockAnnouncements;

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-4xl">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 text-center tracking-tight">
        {t("announcements.title")}
      </h1>

      <div className="space-y-6">
        {loading && announcements.length === 0 ? (
          <div className="text-center text-slate-500 py-12">Загрузка...</div>
        ) : (
          displayAnnouncements.map((announcement, index) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center text-sm text-slate-500 mb-4 font-medium">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(announcement.date).toLocaleDateString("ru-RU", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{announcement.title}</h2>
              <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{announcement.content}</p>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
