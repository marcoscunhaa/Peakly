import { Link, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import { useCallback, useState } from "react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "../contexts/LanguageContext";

export function Navbar() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const scrollToTop = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [navigate]);

  const scrollToContact = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/#contact");
    }
  }, [navigate]);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-2xl border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" onClick={scrollToTop} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <Logo size={44} className="relative group-hover:scale-105 transition-transform duration-300" />
            </div>
            <span className="font-bold text-2xl text-slate-900 tracking-tight">Peakly</span>
          </a>

          {/* Navigation Links - Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            <a
              href="/"
              onClick={scrollToTop}
              className="px-4 py-2.5 text-slate-600 hover:text-slate-900 font-medium transition-colors cursor-pointer"
            >
              {t.nav_home}
            </a>
            <Link
              to="/products"
              className="px-4 py-2.5 text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
              {t.nav_products}
            </Link>
            <Link
              to="/insights"
              className="px-4 py-2.5 text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
              {t.nav_insights}
            </Link>
            <Link
              to="/about"
              className="px-4 py-2.5 text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
              {t.nav_about}
            </Link>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="px-4 py-2.5 text-slate-600 hover:text-slate-900 font-medium transition-colors cursor-pointer"
            >
              {t.nav_contact}
            </a>
            <div className="ml-3">
              <LanguageSwitcher />
            </div>
          </div>

          {/* Mobile: language switcher + hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-4 space-y-2">
            <a
              href="/"
              onClick={scrollToTop}
              className="block px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all font-medium cursor-pointer"
            >
              {t.nav_home}
            </a>
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all font-medium"
            >
              {t.nav_products}
            </Link>
            <Link
              to="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all font-medium"
            >
              {t.nav_insights}
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all font-medium"
            >
              {t.nav_about}
            </Link>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="block px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all font-medium cursor-pointer"
            >
              {t.nav_contact}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
