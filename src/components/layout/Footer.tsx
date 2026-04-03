import { useTranslations } from "next-intl";
import Link from "next/link";
import { COMPANY, ROUTES } from "@/lib/constants";

export default function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="text-white font-bold text-xl mb-3 flex items-center gap-2">
              <span className="text-accent">
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="2" y="8" width="24" height="14" rx="3" fill="currentColor" opacity="0.9"/>
                  <circle cx="8" cy="22" r="3" fill="#1e3a5f" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="20" cy="22" r="3" fill="#1e3a5f" stroke="currentColor" strokeWidth="1.5"/>
                  <rect x="2" y="10" width="8" height="6" rx="1" fill="#1e3a5f" opacity="0.6"/>
                  <rect x="12" y="10" width="8" height="6" rx="1" fill="#1e3a5f" opacity="0.6"/>
                </svg>
              </span>
              {COMPANY.name}
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Routes */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t("footer.routes")}</h3>
            <ul className="space-y-2">
              {ROUTES.map((route) => (
                <li key={route.id}>
                  <a href="#routes" className="text-sm text-slate-400 hover:text-accent transition-colors">
                    {route.from} → {route.to}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t("footer.contacts")}</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${COMPANY.phonesk.replace(/\s/g, "")}`} className="text-accent hover:text-accent-dark transition-colors font-medium">
                  {COMPANY.phonesk} <span className="text-slate-400 font-normal">(SK)</span>
                </a>
              </li>
              <li>
                <a href={`tel:${COMPANY.phoneua.replace(/\s/g, "")}`} className="text-accent hover:text-accent-dark transition-colors font-medium">
                  {COMPANY.phoneua} <span className="text-slate-400 font-normal">(UA)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="text-slate-400 hover:text-white transition-colors">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {year} {COMPANY.name}. {t("footer.rights")}.</p>
          <div className="flex gap-4">
            <Link href="/sk" className="hover:text-slate-300 transition-colors">SK</Link>
            <Link href="/en" className="hover:text-slate-300 transition-colors">EN</Link>
            <Link href="/uk" className="hover:text-slate-300 transition-colors">UA</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
