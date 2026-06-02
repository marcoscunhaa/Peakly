import { TrendingUp, Users, MousePointerClick, DollarSign, Activity, Zap, Search, ArrowUp } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { chartData, trendingKeywords, products } from "../data/mockData";

export function AdminDashboard() {
  const stats = [
    {
      title: "Total Searches",
      value: "31,500",
      change: "+12.5%",
      icon: Search,
      color: "blue",
      bgColor: "bg-blue-100",
      textColor: "text-blue-600"
    },
    {
      title: "Click-Through Rate",
      value: "24.76%",
      change: "+3.2%",
      icon: MousePointerClick,
      color: "green",
      bgColor: "bg-green-100",
      textColor: "text-green-600"
    },
    {
      title: "Conversions",
      value: "598",
      change: "+18.9%",
      icon: DollarSign,
      color: "purple",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600"
    },
    {
      title: "Active Products",
      value: "8",
      change: "+2",
      icon: Activity,
      color: "orange",
      bgColor: "bg-orange-100",
      textColor: "text-orange-600"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="text-gray-600">Real-time SEO & trend monitoring</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.textColor}`} />
                  </div>
                  <span className="flex items-center gap-1 text-green-600 font-semibold text-sm bg-green-50 px-2 py-1 rounded-lg">
                    <ArrowUp className="w-4 h-4" />
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Line Chart - Searches & Conversions */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                Traffic & Conversion Trends
              </h2>
              <p className="text-gray-600 text-sm">Last 8 days performance</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" key="grid-line" />
                <XAxis dataKey="date" stroke="#6B7280" fontSize={12} key="xaxis-line" />
                <YAxis stroke="#6B7280" fontSize={12} key="yaxis-line" />
                <Tooltip
                  key="tooltip-line"
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E5E7EB',
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                />
                <Legend key="legend-line" />
                <Line
                  key="line-searches"
                  type="monotone"
                  dataKey="searches"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', r: 4 }}
                  name="Searches"
                />
                <Line
                  key="line-conversions"
                  type="monotone"
                  dataKey="conversions"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 4 }}
                  name="Conversions"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - Clicks */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                Click-Through Performance
              </h2>
              <p className="text-gray-600 text-sm">Daily affiliate link clicks</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" key="grid-bar" />
                <XAxis dataKey="date" stroke="#6B7280" fontSize={12} key="xaxis-bar" />
                <YAxis stroke="#6B7280" fontSize={12} key="yaxis-bar" />
                <Tooltip
                  key="tooltip-bar"
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E5E7EB',
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                />
                <Bar dataKey="clicks" fill="#3B82F6" radius={[8, 8, 0, 0]} key="bar-clicks" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trending Keywords Table */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm mb-8 overflow-hidden">
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Top Trending Keywords
            </h2>
            <p className="text-gray-600 text-sm">Real-time keyword performance</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Keyword
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Searches
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Growth
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {trendingKeywords.map((keyword, index) => (
                  <tr key={keyword.keyword} className="hover:bg-blue-50 transition-colors">
                    <td className="px-8 py-4">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                        #{index + 1}
                      </div>
                    </td>
                    <td className="px-8 py-4">
                      <span className="font-semibold text-gray-900">{keyword.keyword}</span>
                    </td>
                    <td className="px-8 py-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                        {keyword.category}
                      </span>
                    </td>
                    <td className="px-8 py-4">
                      <span className="font-semibold text-gray-900">
                        {keyword.searches.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-8 py-4">
                      <span className="flex items-center gap-1 text-green-600 font-semibold">
                        <TrendingUp className="w-4 h-4" />
                        +{keyword.growth}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Product Performance */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Product Performance
            </h2>
            <p className="text-gray-600 text-sm">Top performing products by CTR</p>
          </div>
          <div className="divide-y divide-gray-100">
            {products.slice(0, 5).map((product, index) => (
              <div key={product.id} className="p-6 hover:bg-blue-50 transition-colors">
                <div className="flex items-center gap-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                    #{index + 1}
                  </div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.category}</p>
                  </div>
                  <div className="flex items-center gap-8 text-center">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {(Math.random() * 10 + 15).toFixed(1)}%
                      </p>
                      <p className="text-xs text-gray-500">CTR</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {Math.floor(Math.random() * 50 + 30)}
                      </p>
                      <p className="text-xs text-gray-500">Conversions</p>
                    </div>
                    <div className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-semibold flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      +{product.searchGrowth}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Automation Status */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Automation Status</h3>
              <p className="text-blue-100 mb-4">
                AI trend detection is running smoothly. Next update in 6 hours.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="font-semibold">All systems operational</span>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 bg-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                <Zap className="w-16 h-16 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
