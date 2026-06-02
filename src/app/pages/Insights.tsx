import { TrendingUp, Package, DollarSign, Users, Eye, ShoppingCart, Sparkles, Activity, Zap } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { products, trendingKeywords } from "../data/mockData";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Link } from "react-router";

export function Insights() {
  const { t } = useLanguage();

  // Real metrics that matter to users
  const totalProducts = products.length;
  const avgGrowth = Math.round(products.reduce((sum, p) => sum + p.searchGrowth, 0) / products.length);
  const totalSearchVolume = trendingKeywords.reduce((sum, k) => sum + k.searches, 0);

  // Price intelligence metrics
  const avgPrice = Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length);
  const bestDealsCount = products.filter(p => p.originalPrice && p.originalPrice > p.price).length;
  const avgDiscount = Math.round(
    products
      .filter(p => p.originalPrice)
      .reduce((sum, p) => sum + ((p.originalPrice! - p.price) / p.originalPrice! * 100), 0) /
      bestDealsCount
  );

  // Search velocity data (24h pattern)
  const searchVelocityData = [
    { hour: "00:00", velocity: 2847, active: 1245 },
    { hour: "04:00", velocity: 1923, active: 892 },
    { hour: "08:00", velocity: 4521, active: 2134 },
    { hour: "12:00", velocity: 6789, active: 3456 },
    { hour: "16:00", velocity: 8234, active: 4123 },
    { hour: "20:00", velocity: 7123, active: 3567 },
    { hour: "23:59", velocity: 5234, active: 2456 },
  ];

  // Demand momentum (7-day growth)
  const demandMomentumData = [
    { day: "Mon", momentum: 3200, baseline: 2800 },
    { day: "Tue", momentum: 4100, baseline: 3000 },
    { day: "Wed", momentum: 5800, baseline: 3500 },
    { day: "Thu", momentum: 8400, baseline: 4200 },
    { day: "Fri", momentum: 12100, baseline: 5000 },
    { day: "Sat", momentum: 15600, baseline: 6200 },
    { day: "Sun", momentum: 18900, baseline: 7500 },
  ];

  // Category performance
  const categoryPerformanceData = [
    { name: "Electronics", value: 35, color: "#FF9900" },
    { name: "Audio", value: 28, color: "#3B82F6" },
    { name: "Gaming", value: 22, color: "#8B5CF6" },
    { name: "Home", value: 15, color: "#10B981" },
  ];

  // Top trending products
  const topTrending = products
    .sort((a, b) => b.searchGrowth - a.searchGrowth)
    .slice(0, 5);

  // Price zones
  const priceZones = [
    { range: "$0-100", products: 1, demand: "High", color: "#10B981", width: 12.5 },
    { range: "$100-500", products: 4, demand: "Very High", color: "#FF9900", width: 50 },
    { range: "$500-1000", products: 2, demand: "Medium", color: "#3B82F6", width: 25 },
    { range: "$1000+", products: 1, demand: "Growing", color: "#8B5CF6", width: 12.5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50/30">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto px-8 py-8">
          <div className="flex items-end justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-4 shadow-lg shadow-orange-500/25">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                <span className="text-xs font-mono text-white uppercase tracking-wider font-bold">Live Data</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-3">
                {t.insights_title}
              </h1>
              <p className="text-xl text-slate-600 font-mono">{t.insights_subtitle}</p>
            </div>
            <div className="hidden lg:flex items-center gap-3">
              <div className="px-4 py-2 bg-emerald-500 text-white rounded-xl font-mono text-sm font-bold shadow-lg shadow-emerald-500/25">
                ● {t.insights_operational}
              </div>
              <div className="px-4 py-2 bg-white border-2 border-slate-200 rounded-xl font-mono text-sm font-bold text-slate-900">
                {t.insights_updated}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-8 py-12 space-y-8">
        {/* Primary Metrics - Vibrant Cards */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-orange-600" />
            <h2 className="text-sm font-mono text-slate-600 uppercase tracking-wider font-bold">Market Intelligence</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Products Tracked */}
            <div className="group relative bg-white rounded-2xl p-6 border-2 border-slate-200 hover:border-orange-400 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/5 to-transparent rounded-2xl"></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-mono font-bold flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    +12%
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">
                    {t.insights_total_products}
                  </div>
                  <div className="text-4xl font-mono font-bold tracking-tight text-slate-900">
                    {totalProducts.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-600 font-mono">{t.insights_across_categories}</div>
                </div>
              </div>
            </div>

            {/* Growth Rate */}
            <div className="group relative bg-white rounded-2xl p-6 border-2 border-slate-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-2xl"></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-mono font-bold flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    {t.insights_hot}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">
                    {t.insights_avg_growth}
                  </div>
                  <div className="text-4xl font-mono font-bold tracking-tight text-slate-900">
                    {avgGrowth}%
                  </div>
                  <div className="text-sm text-slate-600 font-mono">{t.insights_last_7_days}</div>
                </div>
              </div>
            </div>

            {/* Search Volume */}
            <div className="group relative bg-white rounded-2xl p-6 border-2 border-slate-200 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-2xl"></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-mono font-bold flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    +18%
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">
                    {t.insights_search_volume}
                  </div>
                  <div className="text-4xl font-mono font-bold tracking-tight text-slate-900">
                    {(totalSearchVolume / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-sm text-slate-600 font-mono">{t.insights_monthly_searches}</div>
                </div>
              </div>
            </div>

            {/* Active Deals */}
            <div className="group relative bg-white rounded-2xl p-6 border-2 border-slate-200 hover:border-purple-400 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/5 to-transparent rounded-2xl"></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <div className="px-2 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-mono font-bold">
                    {avgDiscount}% avg
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-wider font-bold">
                    Active Deals
                  </div>
                  <div className="text-4xl font-mono font-bold tracking-tight text-slate-900">
                    {bestDealsCount}
                  </div>
                  <div className="text-sm text-slate-600 font-mono">{t.insights_on_discount}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Charts Row */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Search Velocity */}
          <div className="bg-white rounded-2xl p-8 border-2 border-slate-200 shadow-xl shadow-slate-900/5">
            <div className="flex items-start justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-orange-600" />
                  <h3 className="text-xs font-mono text-slate-600 uppercase tracking-wider font-bold">
                    Search Velocity
                  </h3>
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-1">{t.insights_realtime_activity}</p>
                <p className="text-sm text-slate-500 font-mono">{t.insights_last_24h}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-mono font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                  8.2K
                </div>
                <div className="text-xs text-slate-500 font-mono font-bold">{t.insights_searches_hour}</div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={searchVelocityData}>
                <defs>
                  <linearGradient id="velocityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF9900" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#FF9900" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="hour"
                  stroke="#94A3B8"
                  tick={{ fill: '#64748B', fontSize: 11, fontFamily: 'monospace', fontWeight: 600 }}
                  tickLine={false}
                />
                <YAxis
                  stroke="#94A3B8"
                  tick={{ fill: '#64748B', fontSize: 11, fontFamily: 'monospace', fontWeight: 600 }}
                  tickLine={false}
                  tickFormatter={(value) => `${(value / 1000).toFixed(1)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px',
                    fontFamily: 'monospace',
                    fontSize: '12px',
                    fontWeight: 600,
                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                  }}
                  labelStyle={{ color: '#475569', marginBottom: '4px', fontWeight: 700 }}
                  formatter={(value: number) => [`${value.toLocaleString()} searches`, '']}
                />
                <Area
                  type="monotone"
                  dataKey="velocity"
                  stroke="#FF9900"
                  strokeWidth={3}
                  fill="url(#velocityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Demand Momentum */}
          <div className="bg-white rounded-2xl p-8 border-2 border-slate-200 shadow-xl shadow-slate-900/5">
            <div className="flex items-start justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-xs font-mono text-slate-600 uppercase tracking-wider font-bold">
                    Demand Momentum
                  </h3>
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-1">{t.insights_7day_pattern}</p>
                <p className="text-sm text-slate-500 font-mono">{t.insights_lifecycle}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-mono font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                  +134%
                </div>
                <div className="text-xs text-slate-500 font-mono font-bold">{t.insights_week_growth}</div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={demandMomentumData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="#94A3B8"
                  tick={{ fill: '#64748B', fontSize: 11, fontFamily: 'monospace', fontWeight: 600 }}
                  tickLine={false}
                />
                <YAxis
                  stroke="#94A3B8"
                  tick={{ fill: '#64748B', fontSize: 11, fontFamily: 'monospace', fontWeight: 600 }}
                  tickLine={false}
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '2px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px',
                    fontFamily: 'monospace',
                    fontSize: '12px',
                    fontWeight: 600,
                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                  }}
                  labelStyle={{ color: '#475569', marginBottom: '4px', fontWeight: 700 }}
                />
                <Line
                  type="monotone"
                  dataKey="momentum"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 5, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 7, fill: '#10B981', strokeWidth: 3, stroke: '#fff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Bottom Section: Price Distribution + Category Performance + Top Products */}
        <section className="grid grid-cols-1 lg:grid-cols-[350px,1fr] gap-6">
          {/* Left Column: Price Distribution + Category */}
          <div className="space-y-6">
            {/* Price Distribution */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-xl shadow-slate-900/5">
              <div className="flex items-center gap-2 mb-6">
                <DollarSign className="w-5 h-5 text-purple-600" />
                <h3 className="text-xs font-mono text-slate-600 uppercase tracking-wider font-bold">
                  {t.insights_price_dist}
                </h3>
              </div>
              <div className="space-y-4">
                {priceZones.map((zone) => (
                  <div key={zone.range}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-mono font-bold text-slate-900">{zone.range}</span>
                      <span className="text-xs font-mono text-slate-500">{zone.products} {t.insights_products_label}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${zone.width}%`,
                            background: `linear-gradient(90deg, ${zone.color}, ${zone.color}DD)`
                          }}
                        />
                      </div>
                      <span
                        className="text-xs font-mono font-bold"
                        style={{ color: zone.color }}
                      >
                        {zone.demand}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t-2 border-slate-200">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-mono text-slate-500 mb-1 font-bold">{t.insights_avg_price}</div>
                    <div className="text-2xl font-mono font-bold text-slate-900">${avgPrice}</div>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500 mb-1 font-bold">{t.insights_best_deal}</div>
                    <div className="text-2xl font-mono font-bold text-orange-600">{avgDiscount}%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Performance */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-xl shadow-slate-900/5">
              <div className="flex items-center gap-2 mb-6">
                <Package className="w-5 h-5 text-blue-600" />
                <h3 className="text-xs font-mono text-slate-600 uppercase tracking-wider font-bold">
                  {t.insights_category_perf}
                </h3>
              </div>
              <div className="space-y-3">
                {categoryPerformanceData.map((cat, idx) => (
                  <div key={cat.name} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-white" style={{ backgroundColor: cat.color }}>
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-slate-900">{cat.name}</div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${cat.value}%`, backgroundColor: cat.color }}
                        />
                      </div>
                    </div>
                    <div className="text-sm font-mono font-bold" style={{ color: cat.color }}>
                      {cat.value}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Trending Products */}
          <div className="bg-white rounded-2xl p-8 border-2 border-slate-200 shadow-xl shadow-slate-900/5">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-orange-600" />
              <h3 className="text-xs font-mono text-slate-600 uppercase tracking-wider font-bold">
                {t.insights_top_products}
              </h3>
            </div>
            <div className="space-y-3">
              {topTrending.map((product, idx) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group flex items-center gap-4 p-4 bg-slate-50 hover:bg-gradient-to-r hover:from-orange-50 hover:to-transparent border-2 border-slate-200 hover:border-orange-400 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/10"
                >
                  {/* Rank */}
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/30">
                    <span className="text-lg font-mono font-bold text-white">{idx + 1}</span>
                  </div>

                  {/* Image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border-2 border-slate-200 group-hover:border-orange-400 transition-all"
                  />

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 truncate group-hover:text-orange-600 transition-colors">
                      {product.name}
                    </p>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{product.category}</p>
                  </div>

                  {/* Growth Badge */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                      <div className="text-sm font-mono font-bold text-emerald-600 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        +{product.searchGrowth}%
                      </div>
                      <div className="text-xs text-slate-500 font-mono">{product.rating} ★</div>
                    </div>
                    {product.badge && (
                      <div className="px-3 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-xs font-mono font-bold text-white shadow-lg shadow-orange-500/30">
                        {product.badge}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Live Activity */}
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 border-2 border-slate-700 shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-orange-400" />
                <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Market Activity
                </h3>
              </div>
              <p className="text-2xl font-bold text-white">{t.insights_live_signals}</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500 rounded-xl shadow-lg shadow-emerald-500/30">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-xs font-mono text-white uppercase font-bold">Live Feed</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-800 border-2 border-slate-700 rounded-xl">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-mono text-blue-400 font-bold">{t.insights_now}</span>
              </div>
              <div className="text-4xl font-mono font-bold text-white mb-1">8,234</div>
              <div className="text-sm text-slate-400 font-mono">{t.insights_searches_this_hour}</div>
            </div>

            <div className="p-6 bg-slate-800 border-2 border-slate-700 rounded-xl">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="px-2 py-1 bg-emerald-500 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +23%
                </div>
              </div>
              <div className="text-4xl font-mono font-bold text-white mb-1">4,123</div>
              <div className="text-sm text-slate-400 font-mono">{t.insights_active_users}</div>
            </div>

            <div className="p-6 bg-slate-800 border-2 border-slate-700 rounded-xl">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <div className="px-2 py-1 bg-emerald-500 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +8%
                </div>
              </div>
              <div className="text-4xl font-mono font-bold text-white mb-1">6.7%</div>
              <div className="text-sm text-slate-400 font-mono">{t.insights_ctr}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
