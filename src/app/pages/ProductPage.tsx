import { useParams, Link } from "react-router";
import { Star, TrendingUp, ExternalLink, ShoppingCart, ArrowLeft, Check } from "lucide-react";
import { products } from "../data/mockData";
import { ProductCard } from "../components/ProductCard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useLanguage, useCurrency } from "../contexts/LanguageContext";

export function ProductPage() {
  const { id } = useParams();
  const { t } = useLanguage();
  const { formatPrice } = useCurrency();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">{t.product_not_found}</h1>
        <Link to="/" className="text-orange-600 hover:text-orange-700 font-semibold">
          {t.product_return_home}
        </Link>
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const trendChartData = [
    { day: "Mon", searches: 2400 },
    { day: "Tue", searches: 2800 },
    { day: "Wed", searches: 3200 },
    { day: "Thu", searches: 3800 },
    { day: "Fri", searches: 4500 },
    { day: "Sat", searches: 5200 },
    { day: "Sun", searches: 6100 },
  ];

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-20">
        <Link
          to="/"
          className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-50 hover:bg-slate-100 border border-gray-200 hover:border-orange-200 transition-all group mb-8"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600 group-hover:text-orange-600 group-hover:-translate-x-0.5 transition-all" />
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-200 shadow-xl">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>

            <div className="absolute top-6 left-6 flex flex-col gap-2">
              {product.badge && (
                <span className="px-4 py-2 rounded-xl text-sm font-semibold backdrop-blur-sm shadow-lg bg-orange-600 text-white">
                  {product.badge}
                </span>
              )}
              {product.trendingRank && (
                <span className="px-4 py-2 rounded-xl text-sm font-semibold bg-white text-gray-900 shadow-lg">
                  {t.product_trending_rank(product.trendingRank)}
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-semibold uppercase tracking-wide">
                {product.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"
                    }`}
                  />
                ))}
              </div>
              <span className="font-semibold text-gray-900">{product.rating}</span>
              <span className="text-gray-500">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <div className="flex items-center gap-4 p-4 bg-green-50 border border-green-200 rounded-xl mb-8">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-semibold text-green-900">{t.product_search_growth(product.searchGrowth)}</p>
                <p className="text-sm text-green-700">{t.product_trending_desc}</p>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-5xl font-bold text-gray-900">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-2xl text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-semibold">
                      Save {formatPrice(product.originalPrice - product.price)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-gray-600">{t.product_price_varies}</p>
            </div>

            <a
              href={product.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold text-lg py-5 px-8 rounded-xl hover:shadow-xl hover:shadow-orange-500/30 transition-all mb-4"
            >
              <ShoppingCart className="w-6 h-6" />
              {t.product_buy_amazon}
              <ExternalLink className="w-5 h-5" />
            </a>

            <p className="text-center text-sm text-gray-500 mb-8">{t.product_redirect}</p>

            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
              <h2 className="font-bold text-gray-900 text-lg mb-3">{t.product_about}</h2>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t.product_key_features}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-5 bg-white border border-gray-200 rounded-xl hover:border-orange-300 hover:shadow-lg transition-all"
              >
                <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-orange-600" />
                </div>
                <p className="text-gray-700 font-medium">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trend Analytics */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t.product_trend_analytics}</h2>
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 text-xl mb-2">{t.product_chart_title}</h3>
              <p className="text-gray-600">{t.product_chart_sub}</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '12px' }}
                />
                <Line type="monotone" dataKey="searches" stroke="#EA580C" strokeWidth={3} dot={{ fill: '#EA580C', r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{t.product_related}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
