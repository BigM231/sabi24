"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Languages as LanguagesIcon } from "lucide-react";

const languages = [
  {
    code: "en",
    name: "English",
    native: "English",
    flag: "🇬🇧",
    sample:
      "Your ankara styles aren't just fabric — they're confidence wrappers for every woman who wears them. Which style is YOUR signature look? 💬",
  },
  {
    code: "yo",
    name: "Yoruba",
    native: "Ẹ̀dẹ̀ Yorùbá",
    flag: "🇳🇬",
    sample:
      "Aṣọ ankara rẹ kì í ṣe aṣọ lásán — ó jẹ́ ohun tí ń fi ìgbékalẹ̀ ìgbàgbọ́ fún gbogbo obìnrin tí ó bá wọ̀ ọ́. Iru aṣọ wo ni tìrẹ? 💬",
  },
  {
    code: "ha",
    name: "Hausa",
    native: "Harshen Hausa",
    flag: "🇳🇬",
    sample:
      "Salon ankara dinki ba kawai zane ba ne — su ne abin da ke ba kowace mace da ta saka su kwarin gwiwa. Wane salo ne naki? 💬",
  },
  {
    code: "ig",
    name: "Igbo",
    native: "Asụsụ Igbo",
    flag: "🇳🇬",
    sample:
      "Ankara style gị abụghị naanị akwa — ọ bụ ihe na-enye nwanyị ọ bụla confidence. Kedu style bụ nke gị? 💬",
  },
  {
    code: "pcm",
    name: "Pidgin",
    native: "Naijá",
    flag: "🇳🇬",
    sample:
      "Your ankara style no be just cloth o — na confidence wrapper for every woman wey wear am. Which one be your own signature? 💬",
  },
  {
    code: "sw",
    name: "Kiswahili",
    native: "Kiswahili",
    flag: "🇰🇪",
    sample:
      "Mitindo yako ya ankara si nguo tu — ni kifuniko cha kujiamini kwa kila mwanamke anayevaa. Mtindo wako ni upi? 💬",
  },
  {
    code: "zu",
    name: "isiZulu",
    native: "isiZulu",
    flag: "🇿🇦",
    sample:
      "Izitayela zakho ze-ankara aziyona nje ingubo — ziyisambulelo sokuzethemba kowesifazane ngamunye ozigqokayo. Yisiphi isitayela SAKHO? 💬",
  },
];

export default function Languages() {
  const [active, setActive] = useState("en");
  const activeLang = languages.find((l) => l.code === active)!;

  return (
    <section
      id="languages"
      className="py-20 sm:py-28 relative bg-gradient-to-b from-sabi-dark via-[#0B1120] to-sabi-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sabi-gold/10 border border-sabi-gold/20 text-sabi-gold text-sm font-medium mb-6">
            <LanguagesIcon className="w-4 h-4" />7 African Languages
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Sabi24 speaks{" "}
            <span className="text-sabi-gold">YOUR language</span>
          </h2>
          <p className="text-base text-text-secondary max-w-lg mx-auto">
            Not translated. Localized. Sabi24 <em>thinks</em> in your language.
          </p>
        </motion.div>

        {/* Language Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setActive(lang.code)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === lang.code
                  ? "sabi-gradient-green text-white shadow-lg shadow-sabi-green/25"
                  : "bg-bg-card border border-border-primary text-text-secondary hover:text-text-primary hover:border-border-primary"
              }`}
            >
              <span className="mr-2">{lang.flag}</span>
              {lang.native}
            </button>
          ))}
        </motion.div>

        {/* Sample Post */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl bg-bg-card border border-border-primary p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full sabi-gradient-green flex items-center justify-center text-lg">
                  {activeLang.flag}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    {activeLang.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {activeLang.native}
                  </p>
                </div>
              </div>
              <p className="text-lg text-text-primary leading-relaxed">
                {activeLang.sample}
              </p>
              <div className="flex items-center gap-4 mt-5 pt-4 border-t border-border-primary">
                <span className="text-xs text-text-muted">
                  AI-generated sample post
                </span>
                <div className="flex-1" />
                <div className="flex gap-2">
                  {["Instagram", "WhatsApp"].map((p) => (
                    <span
                      key={p}
                      className="px-2.5 py-1 rounded-md hover:bg-bg-tertiary text-xs text-text-secondary"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
