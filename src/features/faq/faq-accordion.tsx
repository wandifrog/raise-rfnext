"use client";

import { HelpCircle } from "lucide-react";

import { Stagger, StaggerItem } from "@/components/shared/motion-primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/guild-data";
import { cn } from "@/lib/utils";

/**
 * FAQ list rendered as glass panels — the open item lights up with a neon
 * border, alternating cyan/purple down the list.
 */
export function FaqAccordion() {
  return (
    <Stagger>
      {/* keepMounted keeps closed answers in the SSR HTML for SEO/no-JS readers. */}
      <Accordion
        defaultValue={[faqItems[0].id]}
        keepMounted
        className="gap-3 sm:gap-4"
      >
        {faqItems.map((item, index) => {
          const isCyan = index % 2 === 0;
          return (
            <StaggerItem key={item.id}>
              <AccordionItem
                value={item.id}
                className={cn(
                  "glass overflow-hidden rounded-xl transition-all duration-300",
                  isCyan
                    ? "data-open:neon-border-cyan"
                    : "data-open:neon-border-purple",
                )}
              >
                <AccordionTrigger
                  className={cn(
                    "items-center gap-3 rounded-xl px-5 py-4 text-base font-semibold hover:no-underline sm:text-lg",
                    isCyan
                      ? "aria-expanded:text-neon-cyan"
                      : "aria-expanded:text-neon-purple",
                  )}
                >
                  <HelpCircle
                    aria-hidden
                    className={cn(
                      "size-5 shrink-0",
                      isCyan ? "text-neon-cyan" : "text-neon-purple",
                    )}
                  />
                  <span className="flex-1">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:pl-13 sm:text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            </StaggerItem>
          );
        })}
      </Accordion>
    </Stagger>
  );
}
