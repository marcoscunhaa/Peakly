import { Link } from "react-router";
import { Star, TrendingUp, ShoppingCart } from "lucide-react";
import { Product } from "../data/mockData";
import { useLanguage, useCurrency } from "../contexts/LanguageContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useLanguage();
  const { formatPrice } = useCurrency();

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div
        className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
        style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)' }}
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-slate-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.badge && (
              <span className="px-3 py-1.5 rounded-xl text-xs font-bold backdrop-blur-sm shadow-lg bg-orange-600 text-white">
                {product.badge}
              </span>
            )}
            {product.trending && (
              <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-600/10 text-emerald-700 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +{product.searchGrowth}%
              </span>
            )}
          </div>

          {/* Trending Rank */}
          {product.trendingRank && product.trendingRank <= 10 && (
            <div className="absolute top-3 right-3 w-10 h-10 bg-gradient-to-br from-orange-600 to-orange-500 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg shadow-orange-500/30">
              #{product.trendingRank}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 bg-slate-50">
          <p className="text-xs font-bold text-orange-600 mb-2 uppercase tracking-wide">
            {product.category}
          </p>

          <h3 className="font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-slate-900">{product.rating}</span>
            </div>
            <span className="text-sm text-gray-500 font-medium">
              ({product.reviews.toLocaleString()} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-2xl font-bold text-slate-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through font-medium">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* CTA Button */}
          <button className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 hover:shadow-lg hover:shadow-orange-500/30 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            {t.card_view_amazon}
          </button>
        </div>
      </div>
    </Link>
  );
}
