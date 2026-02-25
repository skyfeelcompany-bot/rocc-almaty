import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, Globe } from "lucide-react";
import { useState } from "react";
import DonationModal from "./DonationModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDonationOpen, setIsDonationOpen] = useState(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const navLinks = [
    { to: "/", label: t("nav.home") },
    { to: "/about", label: t("nav.about") },
    { to: "/live", label: t("nav.live") },
    { to: "/ministries", label: t("nav.ministries") },
    { to: "/announcements", label: t("nav.announcements") },
    { to: "/contacts", label: t("nav.contacts") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src="https://radika1.link/2026/02/25/Logo-rocc-2bef1ecc210ee6726.png" alt="Logo" className="h-12 w-auto object-contain" referrerPolicy="no-referrer" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-700">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-blue-600 transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center space-x-1 text-sm font-medium text-slate-700 hover:text-blue-600 outline-none">
              <Globe className="h-4 w-4" />
              <span className="uppercase">{i18n.language}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white border rounded-md shadow-md p-1 mt-2 z-50">
              <DropdownMenuItem onClick={() => changeLanguage("ru")} className="px-4 py-2 text-sm cursor-pointer hover:bg-slate-100 rounded">RU</DropdownMenuItem>
              <DropdownMenuItem onClick={() => changeLanguage("kk")} className="px-4 py-2 text-sm cursor-pointer hover:bg-slate-100 rounded">KK</DropdownMenuItem>
              <DropdownMenuItem onClick={() => changeLanguage("en")} className="px-4 py-2 text-sm cursor-pointer hover:bg-slate-100 rounded">EN</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            onClick={() => setIsDonationOpen(true)}
            className="hidden md:inline-flex h-9 items-center justify-center rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
          >
            {t("live.donate")}
          </button>

          <button
            className="md:hidden p-2 text-slate-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block text-sm font-medium text-slate-700 hover:text-blue-600"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setIsDonationOpen(true);
              setIsMenuOpen(false);
            }}
            className="w-full h-9 items-center justify-center rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-orange-600"
          >
            {t("live.donate")}
          </button>
        </div>
      )}

      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />
    </header>
  );
}
