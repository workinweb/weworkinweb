import { motion } from "framer-motion";
import LottieReact from "../../components/ui/LottieReact";
import GlassCard from "../../components/Cards/GlassCard";
import { lotties } from "../../data/lotties";
import { useTranslations } from "../../i18n/translations";

const services = [
  { key: "websiteDesign", lottie: lotties.websiteDesign },
  { key: "customDevelopment", lottie: lotties.customDevelopment },
  { key: "maintenance", lottie: lotties.maintenance },
  { key: "seo", lottie: lotties.seo },
  { key: "hosting", lottie: lotties.hosting },
  { key: "responsive", lottie: lotties.responsive },
] as const;

export default function Services({ lang }: { lang: "en" | "es" }) {
  const t = useTranslations(lang);

  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-br from-slate-50 to-orange-50 dark:from-slate-900 dark:to-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{t("services.title")}</h2>
          <p className="text-foreground text-lg max-w-2xl mx-auto">
            {t("services.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <GlassCard key={index} className="p-6">
              <div className="mb-6 flex h-36 items-center justify-center">
                <LottieReact
                  src={service.lottie}
                  className="h-36 w-36"
                  style={{ height: "144px", width: "144px" }}
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {t(`services.${service.key}.title`)}
              </h3>
              <p className="text-foreground">
                {t(`services.${service.key}.description`)}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
