import { useState } from "react";
import { useSearchParams } from "react-router";
import { Filter, X, SlidersHorizontal, Search } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products, categories } from "../data/mockData";
import { useLanguage, useCurrency } from "../contexts/LanguageContext";

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { t } = useLanguage();
  const { formatPrice, getCurrencySymbol, getRate } = useCurrency();

  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const maxPrice = 2000;
  const maxPriceDisplay = Math.round(maxPrice * getRate());

  const filteredProducts = products.filter(product => {
    const matchesQuery = query
      ? product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      : true;
    const matchesCategory = selectedCategory === "All Categories" || product.category === selectedCategory;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesRating = product.rating >= minRating;
    return matchesQuery && matchesCategory && matchesPrice && matchesRating;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            {query ? t.search_title_query(query) : t.search_title_all}
          </h1>
          <p className="text-gray-600">{t.search_count(filteredProducts.length)}</p>
        </div>

        <div className="mb-8">
          <div className="relative w-full">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.search_placeholder}
              className="w-full pl-14 pr-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all placeholder:text-gray-400 text-slate-900"
              style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)' }}
            />
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5" />
                  {t.search_filters}
                </h2>
                <button
                  onClick={() => {
                    setSelectedCategory("All Categories");
                    setPriceRange([0, 2000]);
                    setMinRating(0);
                  }}
                  className="text-orange-600 hover:text-orange-700 text-sm font-semibold"
                >
                  {t.search_reset_all}
                </button>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-3">{t.search_category}</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        selectedCategory === category
                          ? "bg-orange-500 text-white font-semibold"
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-3">{t.search_price_range}</h3>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-orange-500"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{getCurrencySymbol()} 0</span>
                    <span className="font-semibold text-gray-900">{formatPrice(priceRange[1])}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">{t.search_min_rating}</h3>
                <div className="space-y-2">
                  {[4.5, 4.0, 3.5, 3.0].map(rating => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        minRating === rating
                          ? "bg-orange-500 text-white font-semibold"
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {rating}+ Stars
                    </button>
                  ))}
                  <button
                    onClick={() => setMinRating(0)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                      minRating === 0
                        ? "bg-orange-500 text-white font-semibold"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {t.search_any_rating}
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-full shadow-xl flex items-center justify-center hover:shadow-orange-500/30 transition-all"
          >
            {showFilters ? <X className="w-6 h-6" /> : <Filter className="w-6 h-6" />}
          </button>

          {/* Mobile Filters Overlay */}
          {showFilters && (
            <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setShowFilters(false)}>
              <div
                className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5" />
                    {t.search_filters}
                  </h2>
                  <button onClick={() => setShowFilters(false)} className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">{t.search_category}</h3>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                          selectedCategory === category
                            ? "bg-orange-500 text-white font-semibold"
                            : "bg-gray-50 text-gray-700"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedCategory("All Categories");
                    setPriceRange([0, 2000]);
                    setMinRating(0);
                    setShowFilters(false);
                  }}
                  className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-xl font-semibold"
                >
                  {t.search_apply_filters}
                </button>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t.search_no_results_title}</h3>
                <p className="text-gray-600 mb-6">{t.search_no_results_sub}</p>
                <button
                  onClick={() => {
                    setSelectedCategory("All Categories");
                    setPriceRange([0, 2000]);
                    setMinRating(0);
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-orange-500/20 transition-all"
                >
                  {t.search_reset_filters}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
