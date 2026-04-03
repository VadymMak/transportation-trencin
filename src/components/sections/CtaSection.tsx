import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import { COMPANY } from "@/lib/constants";

export default function CtaSection() {
  const t = useTranslations();

  return (
    <section
      id="contact"
      className="py-20 bg-primary-dark"
      style={{
        background: "linear-gradient(135deg, #1e3a5f 0%, #1e40af 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">
          {t("cta.title")}
        </h2>
        <p className="text-slate-300 text-lg mb-10">
          {t("cta.subtitle")}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 max-w-lg mx-auto">
          <div className="bg-white/10 border border-white/20 rounded-2xl p-5 text-white">
            <div className="text-xs text-slate-400 mb-1">{t("cta.skPhone")}</div>
            <a
              href={`tel:${COMPANY.phonesk.replace(/\s/g, "")}`}
              className="text-accent font-bold text-xl hover:text-accent-dark transition-colors"
            >
              {COMPANY.phonesk}
            </a>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-2xl p-5 text-white">
            <div className="text-xs text-slate-400 mb-1">{t("cta.uaPhone")}</div>
            <a
              href={`tel:${COMPANY.phoneua.replace(/\s/g, "")}`}
              className="text-accent font-bold text-xl hover:text-accent-dark transition-colors"
            >
              {COMPANY.phoneua}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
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
            WhatsApp
          </Button>

          <Button
            as="a"
            href={`viber://chat?number=${COMPANY.viber}`}
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-primary"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M11.398.002C9.473.028 5.331.344 3.014 2.467 1.03 4.45.361 7.34.287 9.939c-.073 2.6-.16 7.47 4.57 8.796h.004l-.004 2.021s-.03.812.504 1.05c.643.289 1.026-.412 1.647-1.07.338-.365.805-.9 1.157-1.31 3.178.266 5.62-.342 5.898-.431.641-.208 4.27-.673 4.86-5.49.61-4.96-.295-8.092-2.009-9.516l-.001-.002c-.512-.435-2.567-1.963-6.515-2.003l.004.018z"/>
            </svg>
            Viber
          </Button>
        </div>
      </div>
    </section>
  );
}
