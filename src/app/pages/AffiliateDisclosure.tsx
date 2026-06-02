import { Shield, CheckCircle2, DollarSign, TrendingUp, AlertCircle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function AffiliateDisclosure() {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white min-h-screen">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-full mb-6">
            <Shield className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-semibold text-orange-700">{t.affiliate_badge}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            {t.affiliate_title}
          </h1>
          <p className="text-slate-600 text-lg">{t.affiliate_updated}</p>
        </div>

        {/* Primary Disclosure */}
        <div className="mb-12 p-10 bg-gradient-to-br from-orange-600 to-orange-700 rounded-3xl text-white shadow-2xl shadow-orange-200">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="w-8 h-8 text-orange-200 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-3xl font-bold mb-4">{t.affiliate_primary_title}</h2>
              <p className="text-xl text-orange-50 leading-relaxed">{t.affiliate_primary_text}</p>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {/* What This Means */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t.affiliate_means_title}</h2>
            </div>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.affiliate_means_p1}</p>
              <div className="p-6 bg-emerald-50 border-2 border-emerald-200 rounded-xl">
                <p className="text-emerald-900 font-semibold text-lg">
                  <CheckCircle2 className="w-5 h-5 inline mr-2 text-emerald-600" />
                  {t.affiliate_means_box}
                </p>
              </div>
            </div>
          </section>

          {/* How Affiliate Links Work */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.affiliate_how_title}</h2>
            <div className="space-y-4">
              {[
                { num: "1", color: "bg-orange-600", title: t.affiliate_step1_title, desc: t.affiliate_step1_desc },
                { num: "2", color: "bg-orange-600", title: t.affiliate_step2_title, desc: t.affiliate_step2_desc },
                { num: "3", color: "bg-orange-600", title: t.affiliate_step3_title, desc: t.affiliate_step3_desc },
                { num: "4", color: "bg-emerald-600", title: t.affiliate_step4_title, desc: t.affiliate_step4_desc },
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className={`flex-shrink-0 w-8 h-8 ${step.color} text-white rounded-full flex items-center justify-center font-bold`}>{step.num}</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-2">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Our Commitment */}
          <section className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-6">{t.affiliate_commitment_title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: t.affiliate_commit_1_title, desc: t.affiliate_commit_1_desc },
                { title: t.affiliate_commit_2_title, desc: t.affiliate_commit_2_desc },
                { title: t.affiliate_commit_3_title, desc: t.affiliate_commit_3_desc },
                { title: t.affiliate_commit_4_title, desc: t.affiliate_commit_4_desc },
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Product Selection Process */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t.affiliate_selection_title}</h2>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">{t.affiliate_selection_intro}</p>
            <ul className="space-y-3">
              {(t.affiliate_selection_items as { label: string; text: string }[]).map((item, i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700"><strong>{item.label}</strong> {item.text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-5 bg-slate-50 border-l-4 border-orange-600 rounded">
              <p className="text-slate-700 font-medium">{t.affiliate_selection_note}</p>
            </div>
          </section>

          {/* FTC Compliance */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.affiliate_ftc_title}</h2>
            <p className="text-lg text-slate-700 leading-relaxed">{t.affiliate_ftc_text}</p>
          </section>

          {/* Third-Party Transactions */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.affiliate_third_party_title}</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-4">{t.affiliate_third_party_intro}</p>
            <ul className="space-y-2 text-slate-700 mb-6">
              {(t.affiliate_third_party_items as string[]).map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-red-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-lg text-slate-700 leading-relaxed">{t.affiliate_third_party_p2}</p>
          </section>

          {/* Contact */}
          <section className="p-8 bg-gradient-to-br from-orange-50 to-slate-50 rounded-2xl border border-orange-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.affiliate_contact_title}</h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              {t.affiliate_contact_text}{" "}
              <a
                href="mailto:peakly.sac@outlook.com"
                className="text-orange-600 hover:text-orange-700 font-semibold underline decoration-2 underline-offset-2"
              >
                peakly.sac@outlook.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
