import { Link } from "react-router";
import { MapPin, TrendingUp, Globe, Zap, Shield, Target, Database, Search, Sparkles } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function AboutUs() {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24">
        {/* Hero */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-semibold text-orange-700">{t.about_badge}</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            {t.about_title}
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-4xl mx-auto">
            {t.about_sub}
          </p>
        </div>

        {/* What Is Peakly */}
        <div className="mb-20 p-10 bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">{t.about_what_title}</h2>
          <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
            <p>{t.about_what_p1}</p>
            <p>{t.about_what_p2}</p>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">{t.about_how_title}</h2>
          <p className="text-center text-slate-600 text-lg mb-12 max-w-3xl mx-auto">{t.about_how_sub}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin,    label: t.about_step1_label, title: t.about_step1_title, desc: t.about_step1_desc, color: "orange" },
              { icon: Database,  label: t.about_step2_label, title: t.about_step2_title, desc: t.about_step2_desc, color: "emerald" },
              { icon: TrendingUp,label: t.about_step3_label, title: t.about_step3_title, desc: t.about_step3_desc, color: "orange" },
              { icon: Search,    label: t.about_step4_label, title: t.about_step4_title, desc: t.about_step4_desc, color: "emerald" },
            ].map((step, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
                <div className={`w-14 h-14 bg-gradient-to-br ${step.color === "orange" ? "from-orange-500 to-orange-600" : "from-emerald-500 to-emerald-600"} rounded-xl flex items-center justify-center mb-4`}>
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <div className={`text-sm font-bold ${step.color === "orange" ? "text-orange-600" : "text-emerald-600"} mb-2`}>{step.label}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Transparency */}
        <div className="mb-20 p-10 bg-gradient-to-br from-orange-50 via-white to-emerald-50 rounded-3xl border-2 border-orange-100">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">{t.about_transparency_title}</h2>
              <p className="text-slate-600">{t.about_transparency_sub}</p>
            </div>
          </div>

          <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
            <p>{t.about_transparency_p1}</p>
            <p>{t.about_transparency_p2}</p>
            <p className="text-base text-slate-600 pt-4 border-t border-slate-200">
              {t.about_transparency_p3}{" "}
              <Link to="/affiliate-disclosure" className="text-orange-600 hover:text-orange-700 font-semibold underline">
                {t.about_transparency_link}
              </Link>.
            </p>
          </div>
        </div>

        {/* Powered by Intelligence */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">{t.about_powered_title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: Zap,      title: t.about_realtime_title, desc: t.about_realtime_desc, color: "orange" },
              { icon: Globe,    title: t.about_regional_title, desc: t.about_regional_desc, color: "emerald" },
              { icon: Target,   title: t.about_demand_title,   desc: t.about_demand_desc,   color: "orange" },
              { icon: Database, title: t.about_nodata_title,   desc: t.about_nodata_desc,   color: "emerald" },
            ].map((card, i) => (
              <div key={i} className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 ${card.color === "orange" ? "bg-orange-100" : "bg-emerald-100"} rounded-xl flex items-center justify-center`}>
                    <card.icon className={`w-6 h-6 ${card.color === "orange" ? "text-orange-600" : "text-emerald-600"}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{card.title}</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Peakly Exists */}
        <div className="p-10 bg-slate-900 rounded-3xl text-white mb-20">
          <h2 className="text-4xl font-bold mb-6">{t.about_why_title}</h2>
          <div className="space-y-4 text-lg leading-relaxed text-slate-200">
            <p>{t.about_why_p1}</p>
            <p>{t.about_why_p2}</p>
            <p>{t.about_why_p3}</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/30 transition-all transform hover:scale-105"
          >
            <TrendingUp className="w-5 h-5" />
            {t.about_cta}
          </Link>
          <p className="text-slate-500 mt-4">{t.about_cta_sub}</p>
        </div>
      </div>
    </div>
  );
}
