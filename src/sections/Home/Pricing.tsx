import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LottieReact from "../../components/ui/LottieReact";
import { lotties } from "../../data/lotties";
import { Rocket, Zap, Building2 } from "lucide-react";
import { useTranslations } from "../../i18n/translations";

const journeyStages = [
  {
    id: "basic",
    icon: <Rocket className="w-8 h-8" />,
    lottie: lotties.pricingBasic,
  },
  {
    id: "growth",
    icon: <Zap className="w-8 h-8" />,
    lottie: lotties.pricingGrowth,
  },
  {
    id: "custom",
    icon: <Building2 className="w-8 h-8" />,
    lottie: lotties.pricingCustom,
  },
] as const;

export default function WebDevJourneyPricing({ lang }: { lang: "en" | "es" }) {
  const t = useTranslations(lang);
  const [selectedStage, setSelectedStage] = useState<(typeof journeyStages)[number]["id"]>(
    journeyStages[0].id
  );

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="py-20 bg-gradient-to-br from-slate-50 to-orange-50 dark:from-slate-900 dark:to-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 id="pricing-title" className="section-title">
            {t("pricing.title")}
          </h2>
          <p className="text-foreground text-xl mb-8">
            {t("pricing.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12" role="tablist" aria-label={t("pricing.title") as string}>
          {journeyStages.map((stage) => (
            <motion.button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={selectedStage === stage.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`glass-card cursor-pointer p-6 text-left ${
                selectedStage === stage.id
                  ? "border-orange-500 ring-2 ring-orange-500/30"
                  : ""
              }`}
              onClick={() => setSelectedStage(stage.id)}
            >
              <div className="flex items-center mb-4">
                <div
                  className={`mr-4 p-2 rounded-full ${
                    selectedStage === stage.id
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white"
                      : "bg-secondary dark:bg-slate-800 text-foreground dark:text-slate-300"
                  }`}
                >
                  {stage.icon}
                </div>
                <h3 className="text-2xl font-semibold text-foreground dark:text-slate-100">
                  {t(`pricing.${stage.id}.name`)}
                </h3>
              </div>
              <p className="text-foreground dark:text-slate-300 mb-2">
                {t(`pricing.${stage.id}.description`)}
              </p>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedStage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-6 md:p-8 relative"
          >
            {journeyStages.map(
              (stage) =>
                stage.id === selectedStage && (
                  <div key={stage.id} className="md:grid md:grid-cols-2 gap-8 ">
                    <div>
                      <h3 className="text-3xl font-bold text-foreground dark:text-slate-100 mb-4">
                        {t(`pricing.${stage.id}.name`)}
                      </h3>
                      <ul className="space-y-3">
                        {t(`pricing.${stage.id}.features`).map(
                          (feature: string, index: number) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-center text-foreground dark:text-slate-300"
                            >
                              <svg
                                className="w-5 h-5 text-orange-500 dark:text-orange-400 mr-3"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                              {feature}
                            </motion.li>
                          )
                        )}
                      </ul>
                      <div className="mt-6 p-4 bg-orange-100 dark:bg-slate-800 rounded-lg">
                        <h4 className="font-semibold mb-2 text-orange-700 dark:text-orange-400">
                          {t("pricing.notes.title")}
                        </h4>
                        <ul className="space-y-2">
                          {t(`pricing.${stage.id}.notes`).map(
                            (note: string, index: number) => (
                              <li
                                key={index}
                                className="text-sm text-foreground dark:text-orange-200"
                              >
                                • {note}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-8 flex items-center justify-center md:mt-0">
                      <LottieReact
                        src={stage.lottie}
                        className="h-64 w-64 md:h-80 md:w-80"
                      />
                    </div>
                  </div>
                )
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
