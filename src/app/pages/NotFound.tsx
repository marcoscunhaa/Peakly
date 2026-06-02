import { Link } from "react-router";
import { Home, Search } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gray-200 mb-4">404</h1>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.notfound_title}</h2>
          <p className="text-xl text-gray-600 mb-8">{t.notfound_sub}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-orange-500/30 transition-all"
          >
            <Home className="w-5 h-5" />
            {t.notfound_home}
          </Link>
          <Link
            to="/products"
            className="flex items-center gap-2 px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-xl font-semibold hover:border-orange-500 hover:shadow-lg transition-all"
          >
            <Search className="w-5 h-5" />
            {t.notfound_browse}
          </Link>
        </div>
      </div>
    </div>
  );
}
