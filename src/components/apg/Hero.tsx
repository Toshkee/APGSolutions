"use client";

import { useState } from "react";
import { motion, type Variants } from "motion/react";
import type { LeadType } from "@/app/actions";
import type { Dictionary } from "@/content";
import type { Locale } from "@/i18n";
import { easeOut } from "../Reveal";
import { LeadForm } from "./LeadForm";
import { CheckItem, Svg } from "./ui";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

type HeroProps = { lang: Locale; t: Dictionary["hero"]; form: Dictionary["cta"]["form"] };

export function Hero({ lang, t: hero, form }: HeroProps) {
  // Same lead form as the bottom section, with its own tab state
  const [type, setType] = useState<LeadType>("carrier");

  // Desktop: at least one full screen tall, so nothing white peeks in under it on first load
  return (
    <section className="relative overflow-hidden bg-deep lg:flex lg:min-h-[max(calc(780px+var(--nav-h)),100svh)] lg:items-center lg:bg-navy">
      {/* Nashville skyline video: a band on phones, full background on desktop (starts under the fixed white nav) */}
      <div aria-hidden="true" className="relative h-[calc(280px+var(--nav-h))] overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: easeOut }}
        >
          {/* Placeholder footage (Pixabay, free license): downtown Nashville at dusk */}
          <video
            className="size-full object-cover object-[60%_center]"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/media/nashville-hero-poster.jpg"
          >
            <source src="/media/nashville-hero.webm" type="video/webm" />
            <source src="/media/nashville-hero.mp4" type="video/mp4" />
          </video>
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,18,50,0.55)_0%,rgba(6,18,50,0.15)_35%,rgba(6,18,50,0.15)_65%,#061232_100%)] lg:hidden" />
        {/* Fades fully into the navy of the stats band below, so there is no visible edge */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(11,27,63,0)_0%,rgba(11,27,63,0)_55%,rgba(11,27,63,0.85)_85%,#0b1b3f_100%),linear-gradient(90deg,rgba(6,18,50,0.97)_0%,rgba(10,31,85,0.85)_40%,rgba(11,36,99,0.3)_62%,rgba(11,36,99,0.05)_100%)] lg:block" />
      </div>

      {/* Desktop: headline on the left, lead form on the right. Phones: form under the headline */}
      <div className="container-apg relative pt-2 pb-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:pt-[calc(64px+var(--nav-h))] lg:pb-[100px]">
        <motion.div variants={container} initial="hidden" animate="show" className="flex max-w-[660px] flex-col items-start lg:min-w-0 lg:flex-1">
          <motion.p
            variants={rise}
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-[7px] text-[12.5px] font-semibold text-white backdrop-blur-sm lg:gap-2.5 lg:px-4 lg:py-[9px] lg:text-sm"
          >
            <Svg src="/apg/badge-dot-mobile.svg" w={7} h={7} className="lg:hidden" />
            <Svg src="/apg/badge-dot.svg" w={8} h={8} className="hidden lg:block" />
            <span className="lg:hidden">{hero.badgeShort}</span>
            <span className="hidden lg:inline">{hero.badge}</span>
          </motion.p>

          <motion.h1
            variants={rise}
            className="display mt-[18px] text-[42px] leading-[0.98] text-white [text-wrap:wrap] lg:mt-[26px] lg:text-[58px] lg:tracking-[-0.5px] xl:text-[68px]"
          >
            {hero.title}
            {/* marker highlight sweeps in behind the accent words once the headline has risen (globals.css .marker) */}
            <span className="marker text-amber">{hero.titleAccent}</span>
          </motion.h1>

          <motion.p
            variants={rise}
            className="mt-4 text-base leading-[1.6] text-on-dark lg:mt-6 lg:max-w-[580px] lg:text-xl"
          >
            <span className="lg:hidden">{hero.leadShort}</span>
            <span className="hidden lg:inline">{hero.lead}</span>
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-6 flex flex-col gap-2.5 text-on-dark lg:mt-[38px] lg:flex-row lg:flex-wrap lg:gap-x-[22px]"
          >
            {hero.trust.map((t) => (
              <CheckItem key={t} tone="dark">
                {t}
              </CheckItem>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: easeOut }}
          className="mt-8 lg:mt-0"
        >
          <LeadForm lang={lang} t={form} type={type} setType={setType} />
        </motion.div>
      </div>
    </section>
  );
}
