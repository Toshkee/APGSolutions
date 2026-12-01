"use client";

import { useState } from "react";
import type { LeadType } from "@/app/actions";
import type { Dictionary } from "@/content";
import { site } from "@/content/site";
import type { Locale } from "@/i18n";
import { Reveal } from "../Reveal";
import { LeadForm } from "./LeadForm";
import { CtaShader } from "./CtaShader";
import { CheckItem } from "./ui";

export function Cta({ lang, t: cta }: { lang: Locale; t: Dictionary["cta"] }) {
  // Lives here so the heading can change with the form tab
  const [type, setType] = useState<LeadType>("carrier");

  return (
    <section id="get-started" className="pt-4 pb-16 lg:pt-[30px] lg:pb-[110px]">
      {/* "#apply" links land here too and switch the form to the driver tab */}
      <span id="apply" className="block scroll-mt-(--nav-h)" aria-hidden="true" />
      <div className="container-apg">
        <Reveal y={20}>
          <div className="relative isolate flex flex-col gap-7 overflow-hidden rounded-[20px] bg-[linear-gradient(90deg,#0b2463_0%,#1557e6_100%)] px-3 pt-8 min-[360px]:px-[18px] pb-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:rounded-[26px] lg:py-16 lg:pr-16 lg:pl-[72px]">
            <CtaShader />
            <div className="relative flex flex-col gap-3 lg:max-w-[500px] lg:gap-5">
              <h2 className="display text-[30px] leading-[1.02] text-white lg:text-[54px]">{type === "driver" ? cta.titleDriver : cta.title}</h2>
              <p className="text-[15px] text-cta-text lg:text-[19px]">
                <span className="lg:hidden">{cta.leadShort}</span>
                <span className="hidden lg:inline">{cta.lead}</span>
              </p>
              <ul className="hidden flex-col gap-3 text-white lg:flex">
                {cta.checks.map((c) => (
                  <li key={c}>
                    <CheckItem tone="dark">{c}</CheckItem>
                  </li>
                ))}
              </ul>
              <a href={site.phoneHref} className="hidden text-[17px] font-bold text-[#d4e0ff] transition-colors hover:text-amber lg:block">
                {cta.call} <span className="whitespace-nowrap">{site.phone}</span>
              </a>
            </div>

            <LeadForm lang={lang} t={cta.form} type={type} setType={setType} />

            {/* py-3 with -my-3: 47px tall tap area without moving the text */}
            <a href={site.phoneHref} className="relative -my-3 py-3 text-center text-[15px] font-bold text-[#d4e0ff] lg:hidden">
              {cta.call} <span className="whitespace-nowrap">{site.phone}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
