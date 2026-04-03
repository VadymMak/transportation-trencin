import { useTranslations } from "next-intl";
import { ROUTES, COMPANY } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function RoutesSection() {
  const t = useTranslations();

  const dayLabel = (day: string) => {
    if (day === "friday") return t("routes.friday");
    if (day === "sunday") return t("routes.sunday");
    return day;
  };

  return (
    <section id="routes" className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-text mb-4">
            {t("routes.title")}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            {t("routes.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROUTES.map((route) => (
            <div
              key={route.id}
              className={`relative bg-white rounded-2xl shadow-sm border-2 transition-shadow hover:shadow-md ${
                route.popular ? "border-accent" : "border-border"
              }`}
            >
              {route.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                  Popular
                </div>
              )}

              <div className="p-6">
                {/* Route header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex-1">
                    <div className="font-bold text-text text-lg">{route.from}</div>
                    <div className="text-xs text-text-muted">Slovakia 🇸🇰</div>
                  </div>
                  <div className="flex flex-col items-center text-text-muted">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-primary" aria-hidden="true">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    <span className="text-xs mt-0.5">{route.duration}</span>
                  </div>
                  <div className="flex-1 text-right">
                    <div className="font-bold text-text text-lg">{route.to}</div>
                    <div className="text-xs text-text-muted">Ukraine 🇺🇦</div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">{t("routes.from")}</span>
                    <span className="font-semibold text-accent">
                      {route.currency}{route.price}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">{t("routes.departure")}</span>
                    <span className="font-medium text-text">{route.departureTime}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">{t("routes.duration")}</span>
                    <span className="font-medium text-text">{route.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Dni</span>
                    <span className="font-medium text-text">
                      {route.departureDays.map(dayLabel).join(", ")}
                    </span>
                  </div>
                </div>

                {/* Seats indicator */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-muted">Miesta</span>
                    <span className={route.seatsLeft <= 5 ? "text-red-500 font-semibold" : "text-green font-semibold"}>
                      {route.seatsLeft}/{route.seatsTotal}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all ${
                        route.seatsLeft <= 5 ? "bg-red-400" : "bg-green"
                      }`}
                      style={{ width: `${(route.seatsLeft / route.seatsTotal) * 100}%` }}
                    />
                  </div>
                </div>

                <Button
                  as="a"
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={route.popular ? "accent" : "primary"}
                  fullWidth
                >
                  {t("routes.book")}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
