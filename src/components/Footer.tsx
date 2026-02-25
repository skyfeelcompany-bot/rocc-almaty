import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Instagram, Send, Youtube, Facebook } from "lucide-react";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-50 border-t py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="mb-4">
            <img src="https://radika1.link/2026/02/25/Logo-rocc-2bef1ecc210ee6726.png" alt="Logo" className="h-16 w-auto object-contain" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-4">{t("nav.home")}</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link to="/about" className="hover:text-blue-600">{t("nav.about")}</Link></li>
            <li><Link to="/live" className="hover:text-blue-600">{t("nav.live")}</Link></li>
            <li><Link to="/ministries" className="hover:text-blue-600">{t("nav.ministries")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-4">{t("nav.contacts")}</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>{t("contacts.address")}</li>
            <li>{t("contacts.schedule")}</li>
            <li>+7 (707) 364 7053</li>
            <li>info@rocc.kz</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-4">Social Media</h4>
          <div className="flex space-x-4 text-slate-600">
            <a href="https://www.instagram.com/rcc.almaty?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600"><Instagram className="h-5 w-5" /></a>
            <a href="https://t.me/roccalmaty" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600"><Send className="h-5 w-5" /></a>
            <a href="https://www.youtube.com/@ROCC.Almaty" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600"><Youtube className="h-5 w-5" /></a>
            <a href="https://www.facebook.com/share/1BuFWWffRf/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600"><Facebook className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="mt-12 text-center text-sm text-slate-500 border-t pt-8">
        © {new Date().getFullYear()} {t("footer.rights")}
      </div>
    </footer>
  );
}
