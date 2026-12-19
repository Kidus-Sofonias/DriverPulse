import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { SectionTitle } from "../ui/SectionTitle";

import { faqs } from "../../data/siteContent";

export function FAQSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="faq" className="section-shell py-24 sm:py-28">
      <SectionTitle
        eyebrow="FAQ"
        title="Questions teams ask before rollout"
        copy="The answers below reflect the real behavior of the product and its current account model."
      />

      <div className="mt-14 space-y-4">
        {faqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <motion.button
              key={item.question}
              className="glass-panel w-full rounded-[28px] p-5 text-left"
              onClick={() => setOpenFaq(isOpen ? -1 : index)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.05, duration: 0.45 }}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl text-white">
                  {item.question}
                </h3>
                <div className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-sky">
                  {isOpen ? "-" : "+"}
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.p
                    initial={{ opacity: 0, height: 0, y: -4 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -4 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden pr-12 pt-4 text-sm leading-7 text-mist"
                  >
                    {item.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
