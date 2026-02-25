import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import DonationModal from "../components/DonationModal";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, PlayCircle } from "lucide-react";

export default function Live() {
  const { t } = useTranslation();
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [sermons, setSermons] = useState<any[]>([]);
  const [activeVideoId, setActiveVideoId] = useState("ija6C4l-078");

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const res = await fetch("/api/sermons");
        if (res.ok) {
          const data = await res.json();
          setSermons(data);
          if (data.length > 0) {
            setActiveVideoId(data[0].youtubeId);
          }
        }
      } catch (error) {
        console.error("Failed to fetch sermons", error);
      }
    };
    fetchSermons();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-5xl">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center tracking-tight">
        {t("live.title")}
      </h1>

      <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl aspect-video relative mb-12">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${activeVideoId}`}
          title="YouTube live stream"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
        <button
          onClick={() => setIsDonationOpen(true)}
          className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-md bg-orange-500 px-8 text-base font-medium text-white shadow transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
        >
          <Heart className="mr-2 h-5 w-5" />
          {t("live.donate")}
        </button>

        <Link
          to="/contacts"
          className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-md border border-slate-200 bg-white px-8 text-base font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950"
        >
          <MessageCircle className="mr-2 h-5 w-5" />
          {t("live.prayer")}
        </Link>
      </div>

      {sermons.length > 1 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Архив проповедей</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sermons.map((sermon) => (
              <button
                key={sermon.id}
                onClick={() => setActiveVideoId(sermon.youtubeId)}
                className={`text-left bg-white rounded-xl shadow-sm border overflow-hidden transition-all hover:shadow-md ${
                  activeVideoId === sermon.youtubeId ? "border-blue-500 ring-1 ring-blue-500" : "border-slate-100"
                }`}
              >
                <div className="aspect-video relative bg-slate-200">
                  <img 
                    src={`https://img.youtube.com/vi/${sermon.youtubeId}/mqdefault.jpg`} 
                    alt={sermon.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 mb-1 line-clamp-2">{sermon.title}</h3>
                  <p className="text-sm text-slate-500">
                    {new Date(sermon.date).toLocaleDateString("ru-RU")}
                    {sermon.speaker && ` • ${sermon.speaker}`}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />
    </div>
  );
}
