import { useTranslations } from "next-intl";
import { BUS_FEATURES } from "@/lib/constants";

const featureIcons: Record<string, React.ReactNode> = {
  snowflake: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L17.83 13H22v-2z"/>
    </svg>
  ),
  wifi: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4 2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
    </svg>
  ),
  usb: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M15 7v4h1v2h-3V5h2l-3-4-3 4h2v8H8v-2.07c.7-.37 1.2-1.08 1.2-1.93 0-1.21-.99-2.2-2.2-2.2-1.21 0-2.2.99-2.2 2.2 0 .85.5 1.56 1.2 1.93V13c0 1.11.89 2 2 2h3v3.05c-.71.37-1.2 1.1-1.2 1.95 0 1.22.99 2.2 2.2 2.2 1.21 0 2.2-.98 2.2-2.2 0-.85-.49-1.58-1.2-1.95V15h3c1.11 0 2-.89 2-2v-2h1V7h-4z"/>
    </svg>
  ),
  seat: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/>
    </svg>
  ),
  suitcase: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 6h-2.18c.07-.44.18-.86.18-1.3C18 2.55 15.87.59 13.32.82 11.8.97 10.44 1.95 9.78 3.32 9.12 4.7 9.1 6.23 9.81 7.63L10 8H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-5-.68c0 1.49-1.21 2.68-2.7 2.68-1.49 0-2.7-1.2-2.7-2.68s1.21-2.68 2.7-2.68c1.49 0 2.7 1.2 2.7 2.68z"/>
    </svg>
  ),
  music: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
    </svg>
  ),
};

export default function BusSection() {
  const t = useTranslations();

  return (
    <section id="bus" className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-text mb-4">
            {t("bus.title")}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            {t("bus.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Bus illustration */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-primary/10 rounded-3xl p-10 flex items-center justify-center">
                <svg viewBox="0 0 200 120" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Mercedes Sprinter minibus">
                  {/* Body */}
                  <rect x="10" y="30" width="175" height="65" rx="10" fill="#1e40af"/>
                  {/* Windows */}
                  <rect x="20" y="38" width="30" height="22" rx="4" fill="#bfdbfe" opacity="0.9"/>
                  <rect x="58" y="38" width="30" height="22" rx="4" fill="#bfdbfe" opacity="0.9"/>
                  <rect x="96" y="38" width="30" height="22" rx="4" fill="#bfdbfe" opacity="0.9"/>
                  <rect x="134" y="38" width="30" height="22" rx="4" fill="#bfdbfe" opacity="0.9"/>
                  {/* Door */}
                  <rect x="148" y="60" width="22" height="30" rx="3" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1"/>
                  {/* Wheels */}
                  <circle cx="45" cy="95" r="16" fill="#1e293b"/>
                  <circle cx="45" cy="95" r="8" fill="#64748b"/>
                  <circle cx="155" cy="95" r="16" fill="#1e293b"/>
                  <circle cx="155" cy="95" r="8" fill="#64748b"/>
                  {/* Stripe */}
                  <rect x="10" y="68" width="175" height="4" rx="2" fill="#f59e0b" opacity="0.8"/>
                  {/* Headlight */}
                  <rect x="10" y="52" width="6" height="12" rx="2" fill="#fef08a"/>
                  {/* Taillight */}
                  <rect x="179" y="52" width="6" height="12" rx="2" fill="#fca5a5"/>
                </svg>
              </div>
              {/* Badges */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                <span className="bg-white border border-border text-text text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                  {t("bus.model")}
                </span>
                <span className="bg-accent text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                  {t("bus.seats")}
                </span>
              </div>
            </div>
          </div>

          {/* Features grid */}
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {BUS_FEATURES.map((feature) => (
                <div
                  key={feature.id}
                  className="flex flex-col items-center text-center p-4 bg-white rounded-xl border border-border hover:border-primary-light transition-colors"
                >
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-2">
                    {featureIcons[feature.icon]}
                  </div>
                  <span className="text-sm font-medium text-text">
                    {t(feature.labelKey as Parameters<typeof t>[0])}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
