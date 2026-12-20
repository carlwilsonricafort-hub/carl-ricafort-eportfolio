import React from "react";
import Link from "next/link";
import { getJSONData } from "@/lib/serverUtils";
import { EmailHoverAction } from "@/components/ui/copy-email-button";

export default async function Footer() {
  const data = await getJSONData();
  const footer = data.footer;
  const links = [
    { label: "Resume", href: "/resume.pdf", external: true },
    { label: "GitHub", href: data.contactInfo.github, external: true },
    { label: "LinkedIn", href: data.contactInfo.linkedin, external: true },
  ].filter((link) => link.href);

  return (
    <footer className="py-4 container border-t mt-20">
      {footer?.heading && footer.text && (
        <div className="mx-auto max-w-2xl space-y-5 py-12 text-center md:py-16">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              {footer.heading}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              {footer.text}
            </p>
          </div>
          {links.length > 0 && (
            <nav aria-label="Contact links" className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  prefetch={false}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              {data.contactInfo.email && (
                <EmailHoverAction
                  email={data.contactInfo.email}
                  variant="footer"
                />
              )}
            </nav>
          )}
        </div>
      )}
      <p className="text-sm text-gray-400 text-center">
        © Carl Wilson U. Ricafort. All rights reserved.
      </p>
    </footer>
  );
}
