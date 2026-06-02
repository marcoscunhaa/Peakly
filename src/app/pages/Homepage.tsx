import { Link } from "react-router";
import {
  TrendingUp,
  Sparkles,
  ArrowRight,
  Zap,
  BarChart3,
  Activity,
  LineChart,
  Truck,
  Headset,
  Shield,
  MapPin,
  Target,
  Users,
  Globe2,
} from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/mockData";
import { useLanguage } from "../contexts/LanguageContext";

export function Homepage() {
  const { t } = useLanguage();
  const topProducts = products.slice(0, 6);

  const intelFeatures = [
    { icon: TrendingUp, titleKey: "intel_feature_1_title" as const, descKey: "intel_feature_1_desc" as const, color: "orange" },
    { icon: Activity,   titleKey: "intel_feature_2_title" as const, descKey: "intel_feature_2_desc" as const, color: "slate" },
    { icon: Zap,        titleKey: "intel_feature_3_title" as const, descKey: "intel_feature_3_desc" as const, color: "orange" },
    { icon: Globe2,     titleKey: "intel_feature_4_title" as const, descKey: "intel_feature_4_desc" as const, color: "slate" },
    { icon: Target,     titleKey: "intel_feature_5_title" as const, descKey: "intel_feature_5_desc" as const, color: "orange" },
    { icon: LineChart,  titleKey: "intel_feature_6_title" as const, descKey: "intel_feature_6_desc" as const, color: "slate" },
  ];

  return (
    <div className="relative bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.05) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-full">
                <Activity className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-semibold text-orange-900">{t.hero_badge}</span>
              </div>

              <div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.05] tracking-tight mb-6">
                  {t.hero_headline_1}
                  <br />
                  <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                    {t.hero_headline_2}
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 leading-relaxed">
                  {t.hero_subtext}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-4">
                <button
                  onClick={() => document.getElementById("trending-products")?.scrollIntoView({ behavior: "smooth" })}
                  className="group px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/30 transition-all flex items-center gap-3"
                >
                  <span>{t.hero_cta_explore}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link
                  to="/products"
                  className="px-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-lg border-2 border-slate-200 hover:border-orange-200 hover:shadow-xl transition-all flex items-center gap-3"
                >
                  <BarChart3 className="w-5 h-5 text-orange-600" />
                  <span>{t.hero_cta_insights}</span>
                </Link>
              </div>
            </div>

            {/* Right Side - Dashboard Preview */}
            <div className="relative hidden lg:block">
              <div className="relative">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-900">{t.hero_dashboard_title}</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-semibold text-slate-600">{t.hero_live}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-orange-100">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-orange-600" />
                        <span className="text-xs font-semibold text-slate-600">{t.hero_trending_score}</span>
                      </div>
                      <div className="text-3xl font-bold text-slate-900">94/100</div>
                      <div className="text-xs text-emerald-600 font-semibold">{t.hero_trending_score_sub}</div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Activity className="w-4 h-4 text-slate-600" />
                        <span className="text-xs font-semibold text-slate-600">{t.hero_search_growth}</span>
                      </div>
                      <div className="text-3xl font-bold text-slate-900">+187%</div>
                      <div className="text-xs text-slate-600 font-semibold">{t.hero_search_growth_sub}</div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-slate-600" />
                        <span className="text-xs font-semibold text-slate-600">{t.hero_consumer_interest}</span>
                      </div>
                      <div className="text-3xl font-bold text-slate-900">2.4M</div>
                      <div className="text-xs text-slate-600 font-semibold">{t.hero_consumer_interest_sub}</div>
                    </div>

                    <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-orange-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 text-orange-600" />
                        <span className="text-xs font-semibold text-slate-600">{t.hero_market_velocity}</span>
                      </div>
                      <div className="text-3xl font-bold text-slate-900">{t.hero_market_velocity_val}</div>
                      <div className="text-xs text-orange-600 font-semibold">{t.hero_market_velocity_sub}</div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl">
                    <div className="text-xs font-semibold text-slate-600 mb-3">{t.hero_chart_label}</div>
                    <div className="h-24 flex items-end gap-1">
                      {[40, 52, 48, 65, 70, 88, 100].map((height, i) => (
                        <div key={i} className="flex-1 relative group">
                          <div
                            className="w-full bg-gradient-to-t from-orange-600 to-orange-400 rounded-t transition-all hover:from-orange-500 hover:to-orange-300"
                            style={{ height: `${height}%` }}
                          ></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating Cards */}
                <div className="absolute -top-4 -right-4 w-48 bg-white rounded-xl border border-slate-200 shadow-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&q=80"
                      alt="MacBook"
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">MacBook Air M4</div>
                      <div className="text-xs text-slate-600">Electronics</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-orange-600">{t.hero_card_growth_1}</span>
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold">{t.hero_card_hot}</span>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 w-48 bg-white rounded-xl border border-slate-200 shadow-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=200&q=80"
                      alt="Headphones"
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">Sony WH-1000XM6</div>
                      <div className="text-xs text-slate-600">Audio</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-orange-600">{t.hero_card_growth_2}</span>
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-bold">{t.hero_card_trending}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-Time Product Intelligence Section */}
      <section className="py-20 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
              {t.intel_title}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              {t.intel_sub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {intelFeatures.map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl hover:border-orange-200 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  feature.color === "orange" ? "bg-gradient-to-br from-orange-100 to-amber-100" : "bg-slate-100"
                } group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-7 h-7 ${feature.color === "orange" ? "text-orange-600" : "text-slate-600"}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{t[feature.titleKey]}</h3>
                <p className="text-slate-600 leading-relaxed">{t[feature.descKey]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-orange-200 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Truck className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t.feat_1_title}</h3>
              <p className="text-slate-600 leading-relaxed">{t.feat_1_desc}</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-orange-200 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Headset className="w-7 h-7 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t.feat_2_title}</h3>
              <p className="text-slate-600 leading-relaxed">{t.feat_2_desc}</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-orange-200 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t.feat_3_title}</h3>
              <p className="text-slate-600 leading-relaxed">{t.feat_3_desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Gaining Momentum */}
      <section id="trending-products" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3 tracking-tight">
                {t.products_title}
              </h2>
              <p className="text-slate-600 text-lg">{t.products_sub}</p>
            </div>
            <Link
              to="/products"
              className="hidden md:flex items-center gap-2 text-orange-600 hover:text-orange-700 font-bold transition-colors"
            >
              <span>{t.products_view_all}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-xl font-bold hover:shadow-xl hover:shadow-orange-500/30 transition-all"
            >
              <span>{t.products_view_all_analysis}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Live Market Activity */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
              {t.live_title}
            </h2>
            <p className="text-xl text-slate-600">{t.live_sub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(t.live_locations as { location: string; product: string; growth: string }[]).map((activity, i) => (
              <div
                key={i}
                className="relative bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-orange-200 hover:shadow-xl transition-all"
              >
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500 rounded-full">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                  <span className="text-xs font-bold text-white">{t.live_badge}</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-orange-600" />
                  <span className="text-lg font-bold text-slate-900">{activity.location}</span>
                </div>

                <div className="mb-3">
                  <div className="text-slate-600 text-sm mb-1">{t.live_trending_category}</div>
                  <div className="font-bold text-slate-900 text-lg">{activity.product}</div>
                </div>

                <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-100 text-orange-700">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-bold text-sm">{activity.growth}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
