import { Link } from "react-router";
import { Scale, AlertTriangle, FileText, ShieldCheck, Ban, ExternalLink } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function TermsOfService() {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white min-h-screen">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 border border-slate-300 rounded-full mb-6">
            <Scale className="w-4 h-4 text-slate-700" />
            <span className="text-sm font-semibold text-slate-700">{t.terms_badge}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            {t.terms_title}
          </h1>
          <p className="text-slate-600 text-lg">{t.terms_updated}</p>
        </div>

        {/* Important Notice */}
        <div className="mb-12 p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{t.terms_notice_title}</h2>
              <p className="text-lg text-slate-700 leading-relaxed">{t.terms_notice_text}</p>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {/* Service Description */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-orange-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t.terms_service_title}</h2>
            </div>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.terms_service_intro}</p>
              <ul className="space-y-2 pl-6">
                {(t.terms_service_items as string[]).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="p-5 bg-slate-50 border-l-4 border-slate-400 rounded-r mt-6">
                <p className="font-semibold text-slate-900">{t.terms_service_note}</p>
              </div>
            </div>
          </section>

          {/* Acceptable Use */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.terms_use_title}</h2>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.terms_use_intro}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r">
                  <p className="font-semibold text-slate-900 mb-1">{t.terms_use_prohibited_title}</p>
                  <ul className="text-sm text-slate-700 space-y-1">
                    {(t.terms_use_prohibited as string[]).map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r">
                  <p className="font-semibold text-slate-900 mb-1">{t.terms_use_conduct_title}</p>
                  <ul className="text-sm text-slate-700 space-y-1">
                    {(t.terms_use_conduct as string[]).map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-base text-slate-600 pt-4">{t.terms_use_violation}</p>
            </div>
          </section>

          {/* Affiliate Links */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-emerald-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t.terms_affiliate_title}</h2>
            </div>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>
                {t.terms_affiliate_p1}{" "}
                <Link to="/affiliate-disclosure" className="text-orange-600 hover:text-orange-700 font-semibold underline">
                  {t.terms_affiliate_link}
                </Link>.
              </p>
              <div className="p-6 bg-amber-50 border-2 border-amber-300 rounded-xl">
                <p className="font-bold text-slate-900 mb-3">{t.terms_affiliate_disclaimer_title}</p>
                <ul className="space-y-2 text-slate-700">
                  {(t.terms_affiliate_items as string[]).map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Product Information */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.terms_product_title}</h2>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.terms_product_p1}</p>
              <ul className="space-y-3 pl-6">
                {(t.terms_product_items as string[]).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.terms_ip_title}</h2>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.terms_ip_p1}</p>
              <p><strong>{t.terms_ip_not}</strong></p>
              <ul className="space-y-2 pl-6">
                {(t.terms_ip_items as string[]).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-red-600 font-bold">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-base text-slate-600 pt-4">{t.terms_ip_note}</p>
            </div>
          </section>

          {/* Disclaimers */}
          <section className="p-8 bg-slate-900 rounded-2xl text-white">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-amber-400" />
              <h2 className="text-3xl font-bold">{t.terms_disclaimers_title}</h2>
            </div>
            <div className="space-y-4 text-slate-200 leading-relaxed">
              {[
                { title: t.terms_disclaimer_as_is_title, text: t.terms_disclaimer_as_is },
                { title: t.terms_disclaimer_liability_title, text: t.terms_disclaimer_liability },
                { title: t.terms_disclaimer_damages_title, text: t.terms_disclaimer_damages },
                { title: t.terms_disclaimer_guarantees_title, text: t.terms_disclaimer_guarantees },
              ].map((item, i) => (
                <div key={i} className="p-5 bg-slate-800 border-l-4 border-amber-500 rounded-r">
                  <p className="font-bold text-white mb-2">{item.title}</p>
                  <p className="text-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Indemnification */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.terms_indemnification_title}</h2>
            <p className="text-lg text-slate-700 leading-relaxed">{t.terms_indemnification_p1}</p>
            <ul className="space-y-2 pl-6 mt-4 text-slate-700">
              {(t.terms_indemnification_items as string[]).map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Termination */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <Ban className="w-5 h-5 text-red-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t.terms_termination_title}</h2>
            </div>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.terms_termination_p1}</p>
              <ul className="space-y-2 pl-6">
                {(t.terms_termination_items as string[]).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-base text-slate-600 pt-4">{t.terms_termination_note}</p>
            </div>
          </section>

          {/* Governing Law */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                <Scale className="w-5 h-5 text-slate-700" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">{t.terms_law_title}</h2>
            </div>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.terms_law_p1}</p>
              <p>{t.terms_law_p2}</p>
              <p className="text-base text-slate-600">{t.terms_law_p3}</p>
            </div>
          </section>

          {/* Changes to Terms */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.terms_changes_title}</h2>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.terms_changes_p1}</p>
              <p>{t.terms_changes_p2}</p>
            </div>
          </section>

          {/* Severability */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.terms_severability_title}</h2>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.terms_severability_p1}</p>
              <p>
                {t.terms_severability_p2}{" "}
                <Link to="/privacy" className="text-orange-600 hover:text-orange-700 font-semibold underline">
                  {t.footer_privacy}
                </Link>
                {" "}{t.terms_severability_and}{" "}
                <Link to="/affiliate-disclosure" className="text-orange-600 hover:text-orange-700 font-semibold underline">
                  {t.footer_affiliate}
                </Link>
                {", "}{t.terms_severability_constitute}
              </p>
            </div>
          </section>

          {/* Contact */}
          <section className="p-8 bg-gradient-to-br from-orange-50 to-slate-50 rounded-2xl border border-orange-100">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-8 h-8 text-orange-600" />
              <h2 className="text-3xl font-bold text-slate-900">{t.terms_contact_title}</h2>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed">
              {t.terms_contact_text}{" "}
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
