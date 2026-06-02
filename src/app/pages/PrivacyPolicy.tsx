import { Shield, MapPin, Eye, Lock, Database, Globe, Mail } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function PrivacyPolicy() {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white min-h-screen">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full mb-6">
            <Lock className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-700">{t.privacy_badge}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            {t.privacy_title}
          </h1>
          <p className="text-slate-600 text-lg">{t.privacy_updated}</p>
        </div>

        {/* Core Privacy Statement */}
        <div className="mb-12 p-10 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl text-white shadow-2xl shadow-emerald-200">
          <div className="flex items-start gap-4">
            <Shield className="w-8 h-8 text-emerald-200 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-3xl font-bold mb-4">{t.privacy_commitment_title}</h2>
              <p className="text-xl text-emerald-50 leading-relaxed">{t.privacy_commitment_text}</p>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {/* What We Do NOT Collect */}
          <section className="p-8 bg-white rounded-2xl border-2 border-emerald-200 shadow-lg shadow-emerald-50">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Eye className="w-8 h-8 text-emerald-600" />
              {t.privacy_not_collect_title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: t.privacy_not_pii_title, desc: t.privacy_not_pii_desc },
                { title: t.privacy_not_accounts_title, desc: t.privacy_not_accounts_desc },
                { title: t.privacy_not_tracking_title, desc: t.privacy_not_tracking_desc },
                { title: t.privacy_not_ids_title, desc: t.privacy_not_ids_desc },
                { title: t.privacy_not_email_title, desc: t.privacy_not_email_desc },
                { title: t.privacy_not_purchases_title, desc: t.privacy_not_purchases_desc },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="text-2xl text-red-500">✗</span>
                  <div>
                    <p className="font-bold text-slate-900">{item.title}</p>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* What We DO Collect */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Database className="w-8 h-8 text-orange-600" />
              {t.privacy_do_collect_title}
            </h2>

            <div className="space-y-6">
              <div className="p-6 bg-orange-50 border-l-4 border-orange-600 rounded-r-xl">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{t.privacy_ip_title}</h3>
                    <p className="text-slate-700 leading-relaxed mb-3">{t.privacy_ip_p1}</p>
                    <p className="text-slate-600 text-sm">
                      <strong>{t.privacy_ip_what_we_do}</strong><br />
                      <strong>{t.privacy_ip_what_we_dont}</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-l-4 border-slate-400 rounded-r-xl">
                <div className="flex items-start gap-4">
                  <Globe className="w-6 h-6 text-slate-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{t.privacy_logs_title}</h3>
                    <p className="text-slate-700 leading-relaxed mb-3">{t.privacy_logs_p1}</p>
                    <ul className="space-y-1 text-slate-600 text-sm">
                      {(t.privacy_logs_items as string[]).map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                    <p className="text-slate-600 text-sm mt-3">{t.privacy_logs_purpose}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-l-4 border-slate-400 rounded-r-xl">
                <div className="flex items-start gap-4">
                  <Database className="w-6 h-6 text-slate-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{t.privacy_analytics_title}</h3>
                    <p className="text-slate-700 leading-relaxed mb-3">{t.privacy_analytics_p1}</p>
                    <ul className="space-y-1 text-slate-600 text-sm">
                      {(t.privacy_analytics_items as string[]).map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                    <p className="text-slate-600 text-sm mt-3">{t.privacy_analytics_purpose}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.privacy_how_use_title}</h2>
            <div className="space-y-4">
              {[
                { title: t.privacy_use_1_title, desc: t.privacy_use_1_desc },
                { title: t.privacy_use_2_title, desc: t.privacy_use_2_desc },
                { title: t.privacy_use_3_title, desc: t.privacy_use_3_desc },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">{i + 1}</div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Third-Party Services */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.privacy_third_party_title}</h2>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.privacy_third_party_p1}</p>
              <p>{t.privacy_third_party_p2}</p>
              <p className="text-base text-slate-600 p-4 bg-slate-50 border-l-4 border-slate-400 rounded-r">
                {t.privacy_third_party_note}
              </p>
            </div>
          </section>

          {/* Cookies */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.privacy_cookies_title}</h2>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.privacy_cookies_intro}</p>
              <ul className="space-y-2 pl-6">
                {(t.privacy_cookies_items as { label: string; text: string }[]).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span><strong>{item.label}</strong> {item.text}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-4"><strong>{t.privacy_cookies_not_use}</strong></p>
              <ul className="space-y-1 pl-6 text-slate-600">
                {(t.privacy_cookies_not_items as string[]).map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
              <p className="text-base text-slate-600 mt-4">{t.privacy_cookies_note}</p>
            </div>
          </section>

          {/* Data Security */}
          <section className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-8 h-8 text-emerald-400" />
              <h2 className="text-3xl font-bold">{t.privacy_security_title}</h2>
            </div>
            <div className="space-y-4 text-slate-200 leading-relaxed">
              <p>{t.privacy_security_intro}</p>
              <ul className="space-y-2 pl-6">
                {(t.privacy_security_items as { label: string; text: string }[]).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span><strong>{item.label}</strong> {item.text}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-300 pt-4 border-t border-slate-700">{t.privacy_security_note}</p>
            </div>
          </section>

          {/* Your Privacy Rights */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.privacy_rights_title}</h2>
            <div className="space-y-4 text-lg text-slate-700 leading-relaxed">
              <p>{t.privacy_rights_p1}</p>
              <p><strong>{t.privacy_rights_p2}</strong></p>
              <ul className="space-y-2 pl-6">
                {(t.privacy_rights_items as string[]).map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Children's Privacy */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.privacy_children_title}</h2>
            <p className="text-lg text-slate-700 leading-relaxed">{t.privacy_children_text}</p>
          </section>

          {/* Changes to Privacy Policy */}
          <section className="p-8 bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-100">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.privacy_changes_title}</h2>
            <p className="text-lg text-slate-700 leading-relaxed">{t.privacy_changes_text}</p>
          </section>

          {/* Contact */}
          <section className="p-8 bg-gradient-to-br from-orange-50 to-emerald-50 rounded-2xl border border-orange-100">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="w-8 h-8 text-orange-600" />
              <h2 className="text-3xl font-bold text-slate-900">{t.privacy_contact_title}</h2>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed">
              {t.privacy_contact_text}{" "}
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
