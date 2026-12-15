"use client";

import { useState } from "react";
import { CheckIcon, EnvelopeClosedIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scrollReveal";
import { ServiceItem } from "@/types/data";

interface ServicesSectionProps {
  services: ServiceItem[];
  email?: string;
}

export default function ServicesSection({
  services,
  email,
}: ServicesSectionProps) {
  const [selectedOfferings, setSelectedOfferings] = useState<
    Record<string, string[]>
  >({});
  const [inquiredServices, setInquiredServices] = useState<string[]>([]);

  const toggleServiceInquiry = (serviceId: string) => {
    setInquiredServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const toggleOffering = (serviceId: string, offeringId: string) => {
    setSelectedOfferings((prev) => {
      const current = prev[serviceId] ?? [];
      const exists = current.includes(offeringId);
      const next = exists
        ? current.filter((id) => id !== offeringId)
        : [...current, offeringId];

      return {
        ...prev,
        [serviceId]: next,
      };
    });
  };

  const clearAll = () => {
    setSelectedOfferings({});
    setInquiredServices([]);
  };

  const totalSelectedOfferings = Object.values(selectedOfferings).reduce(
    (sum, ids) => sum + ids.length,
    0
  );

  const activeServices = services.filter(
    (service) =>
      inquiredServices.includes(service.id) ||
      (selectedOfferings[service.id]?.length ?? 0) > 0
  );

  const hasSelection = activeServices.length > 0;

  const selectionSummary =
    totalSelectedOfferings > 0
      ? `${activeServices.length} ${
          activeServices.length === 1 ? "service" : "services"
        } · ${totalSelectedOfferings} ${
          totalSelectedOfferings === 1 ? "offering" : "offerings"
        } selected`
      : `${activeServices.length} ${
          activeServices.length === 1 ? "service" : "services"
        } marked for inquiry`;

  const buildGmailComposeHref = () => {
    const recipient = email || "carlwilson.ricafort@foundationu.com";
    const subjectTitles = activeServices.map((s) => s.title).join(", ");
    const subject = subjectTitles
      ? `Service Inquiry: ${subjectTitles}`
      : "Service Inquiry";

    const serviceLines = activeServices.map((service) => {
      const selectedIds = selectedOfferings[service.id] ?? [];
      const chosenTitles = service.offerings
        .filter((offering) => selectedIds.includes(offering.id))
        .map((offering) => offering.title);

      if (chosenTitles.length > 0) {
        return `- ${service.title}: ${chosenTitles.join(", ")}`;
      }
      return `- ${service.title}`;
    });

    const bodyLines = [
      "Hi Carl,",
      "",
      "I'm interested in the following services/offerings:",
      ...serviceLines,
      "",
      "Here is a quick summary of what I need:",
    ];

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: recipient,
      su: subject,
      body: bodyLines.join("\n"),
    });

    return `https://mail.google.com/mail/?${params.toString()}`;
  };

  return (
    <section
      id="services"
      className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
    >
      <ScrollReveal>
        <div className="mb-12 space-y-3">
        <h2 className="font-bold text-3xl md:text-5xl">Services</h2>
        <p className="max-w-2xl text-base text-gray-500 dark:text-gray-400">
          Practical, beginner-scoped builds and helpers for small projects,
          student work, and everyday tasks.
        </p>
      </div>

      <div className="grid gap-6">
        {services.map((service) => {
          const selectedIds = selectedOfferings[service.id] ?? [];
          const isInquired = inquiredServices.includes(service.id);

          return (
            <div
              key={service.id}
              className="rounded-xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-50 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 motion-reduce:transform-none"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    {service.number}
                  </p>
                  <h3 className="text-xl md:text-2xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-500 dark:text-gray-400">
                    {service.subtitle}
                  </p>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant={isInquired ? "default" : "outline"}
                  onClick={() => toggleServiceInquiry(service.id)}
                  aria-pressed={isInquired}
                >
                  {isInquired ? "Inquired" : "Inquire"}
                </Button>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-4 space-y-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Included With Every Build
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Select Offerings (Optional)
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {service.offerings.map((offering) => {
                      const isSelected = selectedIds.includes(offering.id);
                      return (
                        <button
                          key={offering.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            toggleOffering(service.id, offering.id)
                          }
                          className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-colors duration-200 ${
                            isSelected
                              ? "border-zinc-900 bg-zinc-100/80 dark:border-zinc-100 dark:bg-zinc-800/80"
                              : "border-zinc-200 bg-zinc-50/60 hover:border-zinc-400 hover:bg-zinc-100/80 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/70"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="text-sm font-medium text-foreground">
                              {offering.title}
                            </div>
                            {offering.details && (
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {offering.details}
                              </p>
                            )}
                          </div>
                          <span className="mt-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                            {isSelected ? "Selected" : "Select"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </ScrollReveal>

      {hasSelection && (
        <div
          role="region"
          aria-label="Service inquiry selection"
          className="fixed bottom-4 inset-x-4 z-50 mx-auto max-w-2xl rounded-xl border border-zinc-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-white/85 dark:border-zinc-800 dark:bg-zinc-900/95 dark:supports-[backdrop-filter]:bg-zinc-900/85"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-foreground">
              {selectionSummary}
            </p>
            <div className="flex items-center gap-2 ml-auto">
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={clearAll}
              >
                Clear
              </Button>
              <Button asChild size="sm">
                <a
                  href={buildGmailComposeHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <EnvelopeClosedIcon className="mr-2 h-3.5 w-3.5" />
                  Start Inquiry
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
