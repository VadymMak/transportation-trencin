import { useTranslations } from "next-intl";
import { STATS } from "@/lib/constants";

interface StatItem {
  value: string;
  labelKey: string;
  icon: React.ReactNode;
}

export default function StatsBar() {
  const t = useTranslations();

  const stats: StatItem[] = [
    {
      value: `${STATS.years}+`,
      labelKey: "stats.years",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7z"/>
        </svg>
      ),
    },
    {
      value: `${STATS.passengers}+`,
      labelKey: "stats.passengers",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
      ),
    },
    {
      value: `${STATS.routes}`,
      labelKey: "stats.routes",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
          <path d="M1.5 4v1.5c0 4.14 2.5 7.7 6.5 9.29V20H5v2h14v-2h-3v-5.21c3.96-1.6 6.5-5.16 6.5-9.29V4H1.5zm2 1.5H20.5v0C20 9.1 16.5 12 12 12 7.5 12 4 9.1 3.5 5.5z"/>
        </svg>
      ),
    },
    {
      value: `${STATS.seats}`,
      labelKey: "stats.seats",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-accent" aria-hidden="true">
          <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-primary py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.labelKey} className="flex flex-col items-center text-center gap-2">
              {stat.icon}
              <span className="text-3xl font-extrabold text-white">{stat.value}</span>
              <span className="text-sm text-slate-300">{t(stat.labelKey)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
