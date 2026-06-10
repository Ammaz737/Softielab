"use client";

import Image from "next/image";

const clients = [
  { name: "Client", logo: "/part1.png" },
  { name: "Client", logo: "/part2.png" },
];

function ClientLogo({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="flex h-20 w-56 shrink-0 items-center justify-center px-6 sm:h-24 sm:w-64">
      <Image
        src={logo}
        alt={`${name} logo`}
        width={260}
        height={96}
        className="max-h-16 w-auto object-contain opacity-85 transition-opacity duration-300 hover:opacity-100 sm:max-h-20"
        unoptimized
      />
    </div>
  );
}

function LogoRow({ ariaHidden = false }: { ariaHidden?: boolean }) {
  const items = [...clients, ...clients, ...clients];

  return (
    <div
      className="flex shrink-0 items-center gap-12 sm:gap-16"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((client, index) => (
        <ClientLogo key={`${client.logo}-${index}`} {...client} />
      ))}
    </div>
  );
}

export function Clients() {
  return (
    <section className="border-t border-border bg-background py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-lg font-semibold tracking-tight text-foreground sm:mb-10 sm:text-xl">
          Our Clients
        </h2>

        <div className="clients-marquee relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24" />

          <div className="clients-marquee__track flex w-max items-center">
            <LogoRow />
            <LogoRow ariaHidden />
          </div>
        </div>
      </div>
    </section>
  );
}
