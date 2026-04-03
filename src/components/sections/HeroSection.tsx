import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import { COMPANY, UPCOMING_DEPARTURES, ROUTES } from "@/lib/constants";

export default function HeroSection() {
  const t = useTranslations();

  const getRouteName = (routeId: string) => {
    const route = ROUTES.find((r) => r.id === routeId);
    return route ? `${route.from} → ${route.to}` : routeId;
  };

  return (
    <section
      id="hero"
      className="relative bg-primary-dark overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1e3a5f 0%, #1e40af 50%, #1e3a5f 100%)",
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 text-accent text-sm font-medium px-4 py-2 rounded-full mb-6">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              {t("hero.badge")}
            </div>

            <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              {t("hero.title")}{" "}
              <span className="text-accent">{t("hero.titleAccent")}</span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-lg">
              {t("hero.subtitle")}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Button
                as="a"
                href={`tel:${COMPANY.phonesk.replace(/\s/g, "")}`}
                variant="accent"
                size="lg"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
                {t("hero.callCta")}
              </Button>

              <Button
                as="a"
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                {t("hero.whatsappCta")}
              </Button>

              <Button
                as="a"
                href={`viber://chat?number=${COMPANY.viber}`}
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M11.398.002C9.473.028 5.331.344 3.014 2.467 1.03 4.45.361 7.34.287 9.939c-.073 2.6-.16 7.47 4.57 8.796h.004l-.004 2.021s-.03.812.504 1.05c.643.289 1.026-.412 1.647-1.07.338-.365.805-.9 1.157-1.31 3.178.266 5.62-.342 5.898-.431.641-.208 4.27-.673 4.86-5.49.61-4.96-.295-8.092-2.009-9.516l-.001-.002c-.512-.435-2.567-1.963-6.515-2.003l.004.018zM11.45 1.88c3.52.035 5.37 1.31 5.812 1.685 1.463 1.218 2.163 4.025 1.65 8.246-.486 4.014-3.384 4.287-3.924 4.461-.235.076-2.475.624-5.24.446 0 0-2.078 2.505-2.726 3.155-.1.102-.214.145-.293.125-.11-.027-.14-.154-.139-.34l.015-3.068v-.003c-4.013-1.11-3.78-5.202-3.72-7.49.064-2.293.632-4.781 2.296-6.397C7.606 1.2 11.003 1.845 11.45 1.88zm.012 2.588a.507.507 0 0 0-.508.507.507.507 0 0 0 .508.508c2.698 0 4.89 2.192 4.89 4.89a.507.507 0 0 0 .508.508.507.507 0 0 0 .507-.508c0-3.26-2.645-5.905-5.905-5.905zm-2.668.753c-.205-.01-.43.057-.605.205-.004.003-.007.006-.012.009 0 0-.766.622-.766 1.85 0 1.226.805 2.42.921 2.59.006.01.015.023.022.034 1.108 1.587 2.356 2.516 3.548 3.038 1.22.534 1.906.449 2.269.36.003-.001.006-.003.009-.003l.007-.003c.924-.213 1.447-1.095 1.447-1.095v-.003c.194-.397.114-.707-.037-.927-.376-.588-1.625-1.26-1.758-1.334l-.008-.004c-.22-.114-.444-.14-.644-.036 0 0-.07.042-.184.148a5.225 5.225 0 0 0-.332.354 1.48 1.48 0 0 1-.228.234c-.133.092-.263.065-.41-.005-.015-.007-.028-.016-.042-.023-.418-.218-1.158-.736-1.685-1.33-.433-.488-.762-1.065-.876-1.367-.063-.166-.048-.287.056-.42.126-.158.295-.283.44-.384.16-.11.256-.184.308-.253v-.002c.142-.187.168-.414.069-.64a10.32 10.32 0 0 0-.596-1.18c-.136-.23-.426-.356-.723-.373l-.01.009z"/>
                </svg>
                {t("hero.viberCta")}
              </Button>
            </div>

            {/* Bus icon */}
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20h12c1.1 0 2-.9 2-2V8h2V6h-2V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v3h2V5h14v3ZM8 18H6v-2h2v2Zm10 0H10v-2h8v2ZM4 13h16v-3H4v3Z"/>
              </svg>
              Mercedes Sprinter 2022 · 16 miest
            </div>
          </div>

          {/* Right — upcoming departures card */}
          <div className="lg:pl-8">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-white">
              <h2 className="text-lg font-semibold mb-4 text-accent">{t("hero.nextDepartures")}</h2>
              <ul className="space-y-3">
                {UPCOMING_DEPARTURES.map((dep, idx) => (
                  <li key={idx} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                    <div>
                      <div className="font-semibold text-sm">{getRouteName(dep.routeId)}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{dep.date} · {dep.time}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-green-400 font-medium">
                        {dep.seatsLeft} {t("hero.seatsLeft")}
                      </span>
                      <Button
                        as="a"
                        href={`https://wa.me/${COMPANY.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="accent"
                        size="sm"
                      >
                        {t("hero.bookNow")}
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
