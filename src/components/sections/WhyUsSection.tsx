import { useTranslations } from "next-intl";
import { ADVANTAGES } from "@/lib/constants";

const icons: Record<string, React.ReactNode> = {
  armchair: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 13V7c0-2.21-1.79-4-4-4H9C6.79 3 5 4.79 5 7v6c-1.1 0-2 .9-2 2v4h2v1h2v-1h6v1h2v-1h2v-4c0-1.1-.9-2-2-2zm-4 0H9v-1h6v1zm0-3H9V7h6v3z"/>
    </svg>
  ),
  shield: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
    </svg>
  ),
  clock: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
    </svg>
  ),
  tag: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/>
    </svg>
  ),
  bag: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 6h-2.18c.07-.44.18-.86.18-1.3C18 2.55 15.87.59 13.32.82 11.8.97 10.44 1.95 9.78 3.32 9.12 4.7 9.1 6.23 9.81 7.63L10 8H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-5-.68c0 1.49-1.21 2.68-2.7 2.68-1.49 0-2.7-1.2-2.7-2.68s1.21-2.68 2.7-2.68c1.49 0 2.7 1.2 2.7 2.68z"/>
    </svg>
  ),
  headset: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1C7.03 1 3 5.03 3 10v7c0 1.66 1.34 3 3 3h1v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-2v8h1c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z"/>
    </svg>
  ),
};

export default function WhyUsSection() {
  const t = useTranslations();

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-text mb-4">
            {t("whyUs.title")}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            {t("whyUs.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ADVANTAGES.map((adv) => (
            <div
              key={adv.id}
              className="flex gap-4 p-6 rounded-xl border border-border hover:border-primary-light hover:shadow-sm transition-all"
            >
              <div className="shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                {icons[adv.icon]}
              </div>
              <div>
                <h3 className="font-semibold text-text text-base mb-1">
                  {t(adv.titleKey as Parameters<typeof t>[0])}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {t(adv.descKey as Parameters<typeof t>[0])}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
