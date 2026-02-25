import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 text-center tracking-tight">
          {t("about.title")}
        </h1>
        
        <div className="prose prose-lg prose-slate mx-auto text-slate-700">
          <p className="text-xl leading-relaxed mb-8 text-center font-medium text-slate-800">
            {t("about.vision")}
          </p>
          
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 mt-12">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4 text-center">Наши Ценности</h2>
            <ul className="space-y-4 text-lg text-slate-700 list-disc pl-6">
              <li><strong>Искренность:</strong> Мы стремимся быть настоящими перед Богом и друг другом.</li>
              <li><strong>Простота:</strong> Мы верим, что Евангелие доступно каждому.</li>
              <li><strong>Изучение Библии:</strong> Слово Божье — фундамент нашей веры и жизни.</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
