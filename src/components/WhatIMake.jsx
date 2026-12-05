import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Sparkles } from "lucide-react";

const offerings = [
  {
    title: "Logo & Branding",
    summary:
      "Build a memorable identity with a cohesive logo and brand system that works everywhere.",
    items: [
      "Logo Design",
      "Business Cards",
      "Brand Design",
      "Letterheads",
      "Company Profiles",
      "Business Stationery",
    ],
  },
  {
    title: "Social Media Graphics",
    summary:
      "Scroll-stopping visuals and campaign graphics tailored to each platform.",
    items: [
      "Facebook Posts",
      "Promotional Posters",
      "Facebook Covers",
      "YouTube Thumbnails",
      "Instagram Posts",
      "Stories",
      "Advertisements",
    ],
  },
  {
    title: "Print & Business Materials",
    summary:
      "Polished print collateral that keeps your business consistent on paper.",
    items: [
      "Flyers",
      "Brochures",
      "Menus",
      "Tarpaulins",
      "Product Labels",
      "Stickers",
      "Product Packaging",
      "Price Lists",
      "Signages",
    ],
  },
  {
    title: "Personal & Event Design",
    summary:
      "Personalized designs for the moments and milestones that matter.",
    items: [
      "Wedding Invitations",
      "Birthday Invitations",
      "Certificates",
      "Resumes / CVs",
      "Event Invitations",
      "Thank-You Cards",
      "Greeting Cards",
      "Photo Collages",
    ],
  },
  {
    title: "Digital & Presentation Design",
    summary:
      "Clear, professional presentations and digital pieces that communicate with impact.",
    items: [
      "PowerPoint Presentations",
      "Business Presentations",
      "Infographics",
      "Digital Invitations",
      "Portfolio Design",
    ],
  },
  {
    title: "Custom Design & Merchandise",
    summary:
      "Custom merch and everyday items that keep your brand close at hand.",
    items: [
      "Lanyards",
      "T-Shirt Designs",
      "Calendars",
      "Mugs",
      "Tote Bags",
      "Keychains",
      "ID Layouts",
      "Personalized Gifts",
    ],
  },
];

const formatIndex = (index) => String(index + 1).padStart(2, "0");

export const WhatIMake = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleOffering = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      className="section-pad relative overflow-hidden"
      aria-labelledby="what-i-make-heading"
    >
      <div
        className="absolute top-1/3 -left-24 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mb-10 md:mb-14">
          <div className="flex items-center gap-3 animate-fade-in">
            <span className="h-px w-10 bg-primary/70" aria-hidden="true" />
            <span className="section-eyebrow">What I Make</span>
          </div>

          <h2
            id="what-i-make-heading"
            className="section-heading mt-4 mb-5 animate-fade-in animation-delay-100"
          >
            Designs that{" "}
            <span className="font-serif italic font-normal text-foreground">
              tell your story.
            </span>
          </h2>

          <p className="max-w-2xl text-balance text-muted-foreground animate-fade-in animation-delay-200">
            From brand identities to print, digital, and custom merchandise,
            here's a closer look at the work I create.
          </p>
        </div>

        <div className="glass rounded-3xl border border-primary/20 overflow-hidden animate-fade-in animation-delay-300">
          <ul>
            {offerings.map((offering, index) => {
              const isOpen = openIndex === index;
              const panelId = `offering-panel-${index}`;

              return (
                <li
                  key={offering.title}
                  className={index > 0 ? "border-t border-border/60" : ""}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleOffering(index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex w-full items-center gap-4 sm:gap-6 px-5 sm:px-8 py-5 sm:py-6 text-left transition-colors duration-300 hover:bg-surface/40"
                    >
                      <span className="w-6 flex-shrink-0 text-xs font-medium tabular-nums text-primary sm:text-sm">
                        {formatIndex(index)}
                      </span>

                      <span className="flex-1 text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary sm:text-2xl">
                        {offering.title}
                      </span>

                      <span
                        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-10 sm:w-10 ${
                          isOpen
                            ? "border-primary bg-primary text-primary-foreground shadow-[0_0_15px_rgba(32,178,166,0.35)]"
                            : "border-primary/30 text-primary group-hover:bg-primary/10"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-300 sm:h-5 sm:w-5 ${
                            isOpen ? "rotate-45" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="px-5 pb-6 pl-12 sm:px-8 sm:pb-7 sm:pl-[5.5rem]"
                  >
                    <p className="mb-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {offering.summary}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {offering.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs text-foreground/90 sm:text-sm"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-primary/20 bg-primary/[0.04] p-4 animate-fade-in animation-delay-400 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
            Not sure where your project fits? That's what the first conversation
            is for.
          </p>
          <Link
            to="/contact"
            className="inline-flex flex-shrink-0 items-center gap-1.5 text-sm font-medium text-primary transition-all duration-300 hover:gap-2.5 hover:text-foreground"
          >
            Let's talk it through
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
