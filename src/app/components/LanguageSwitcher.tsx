import { ReactElement } from "react";
import { useLanguage, Language } from "../contexts/LanguageContext";

function FlagUS() {
  return (
    <svg viewBox="0 0 60 40" width="28" height="19" className="rounded-sm shadow-sm">
      <rect width="60" height="40" fill="#B22234" />
      <rect y="3.077" width="60" height="3.077" fill="white" />
      <rect y="9.231" width="60" height="3.077" fill="white" />
      <rect y="15.385" width="60" height="3.077" fill="white" />
      <rect y="21.538" width="60" height="3.077" fill="white" />
      <rect y="27.692" width="60" height="3.077" fill="white" />
      <rect y="33.846" width="60" height="3.077" fill="white" />
      <rect width="24" height="21.538" fill="#3C3B6E" />
      {/* Stars — simplified grid */}
      {[0,1,2,3,4].map(row =>
        [0,1,2,3,4,5].map(col => (
          <circle
            key={`${row}-${col}`}
            cx={2 + col * 4}
            cy={2 + row * 4}
            r={0.8}
            fill="white"
          />
        ))
      )}
      {[0,1,2,3].map(row =>
        [0,1,2,3,4].map(col => (
          <circle
            key={`b-${row}-${col}`}
            cx={4 + col * 4}
            cy={4 + row * 4}
            r={0.8}
            fill="white"
          />
        ))
      )}
    </svg>
  );
}

function FlagBR() {
  return (
    <svg viewBox="0 0 60 40" width="28" height="19" className="rounded-sm shadow-sm">
      <rect width="60" height="40" fill="#009C3B" />
      <polygon points="30,3 57,20 30,37 3,20" fill="#FFDF00" />
      <circle cx="30" cy="20" r="9" fill="#002776" />
      <path
        d="M21.5 18.5 Q30 14 38.5 18.5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
      <text x="24" y="23" fill="white" fontSize="4.5" fontFamily="sans-serif" fontWeight="bold">
        BRASIL
      </text>
    </svg>
  );
}

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const options: { lang: Language; Flag: () => ReactElement; label: string }[] = [
    { lang: "en", Flag: FlagUS, label: "EN" },
    { lang: "pt", Flag: FlagBR, label: "PT" },
  ];

  return (
    <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
      {options.map(({ lang, Flag, label }) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          title={lang === "en" ? "English" : "Português"}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
            language === lang
              ? "bg-white shadow-sm text-slate-900"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          <Flag />
          <span className="text-xs font-bold tracking-wide">{label}</span>
        </button>
      ))}
    </div>
  );
}
