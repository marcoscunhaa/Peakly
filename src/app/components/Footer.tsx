import { Link, useNavigate } from "react-router";
import { Mail } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "../contexts/LanguageContext";
import { useCallback } from "react";

export function Footer() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const scrollToTop = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [navigate]);

  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <a href="/" onClick={scrollToTop} className="flex items-center gap-3 mb-4 cursor-pointer">
              <Logo size={40} />
              <span className="font-bold text-xl text-gray-900">Peakly</span>
            </a>
            <p className="text-gray-600 mb-4 max-w-md leading-relaxed">
              {t.footer_desc}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">{t.footer_quick_links}</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  onClick={scrollToTop}
                  className="text-gray-600 hover:text-orange-600 transition-colors cursor-pointer"
                >
                  {t.footer_link_home}
                </a>
              </li>
              <li>
                <Link to="/products" className="text-gray-600 hover:text-orange-600 transition-colors">
                  {t.footer_link_products}
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-gray-600 hover:text-orange-600 transition-colors">
                  {t.footer_link_insights}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-orange-600 transition-colors">
                  {t.footer_link_about}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h3 className="font-semibold text-gray-900 mb-4">{t.footer_contact}</h3>
            <p className="text-gray-600 text-sm mb-3 leading-relaxed">
              {t.footer_contact_desc}
            </p>
            <a
              href="mailto:peakly.sac@outlook.com"
              className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium text-sm transition-colors group"
            >
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
              peakly.sac@outlook.com
            </a>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">{t.footer_legal}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-gray-600 hover:text-orange-600 transition-colors">
                  {t.footer_privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-600 hover:text-orange-600 transition-colors">
                  {t.footer_terms}
                </Link>
              </li>
              <li>
                <Link to="/affiliate-disclosure" className="text-gray-600 hover:text-orange-600 transition-colors">
                  {t.footer_affiliate}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure Banner */}
        <div className="mb-8 p-4 bg-orange-50 border border-orange-200 rounded-xl">
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong>Affiliate Disclosure:</strong> {t.footer_disclosure_text}{" "}
            <Link to="/affiliate-disclosure" className="text-orange-600 hover:text-orange-700 font-semibold">
              {t.footer_disclosure_link}
            </Link>
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">{t.footer_copyright}</p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
                {t.footer_privacy}
              </Link>
              <Link to="/terms" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
                {t.footer_terms}
              </Link>
              <Link to="/affiliate-disclosure" className="text-gray-600 hover:text-orange-600 transition-colors font-medium">
                {t.footer_affiliate}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
