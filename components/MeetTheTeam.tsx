"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
};

type MeetTheTeamProps = {
  members: TeamMember[];
  moreCount?: number;
};

export function MeetTheTeam({ members, moreCount = 4 }: MeetTheTeamProps) {
  return (
    <div className="flex w-full flex-col items-center">
      <p className="mb-6 text-base font-semibold uppercase tracking-[0.1em] text-muted sm:mb-8 sm:text-lg">
        Meet the team
      </p>

      <div className="flex flex-row items-center justify-center">
        {members.map((member, index) => (
          <div
            key={member.id}
            className={cn(
              "group relative z-[1] transition-transform duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-[1.08]",
              index > 0 && "-ml-5 sm:-ml-6"
            )}
          >
            {/* Tooltip — sirf hover par */}
            <div
              className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-xl bg-[#1e1d36] px-4 py-2.5 opacity-0 invisible transition-all duration-200 group-hover:visible group-hover:opacity-100"
              role="tooltip"
            >
              <p className="text-base font-bold leading-snug text-white">{member.name}</p>
              <p className="text-sm leading-snug text-white/65">{member.role}</p>
              <span
                className="absolute -bottom-1.5 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[6px] border-x-transparent border-t-[#1e1d36]"
                aria-hidden
              />
            </div>

            {/* Circular avatar */}
            <div className="size-24 shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-surface sm:size-28">
              <Image
                src={member.image}
                alt={member.name}
                width={112}
                height={112}
                className="size-full object-cover object-top"
                unoptimized
              />
            </div>
          </div>
        ))}

        {/* +4 badge */}
        <div
          className="-ml-5 flex size-24 shrink-0 items-center justify-center rounded-full border-[3px] border-white bg-[#eef2f8] text-base font-semibold text-foreground sm:-ml-6 sm:size-28 sm:text-lg"
          aria-label={`${moreCount} more team members`}
        >
          +{moreCount}
        </div>
      </div>
    </div>
  );
}
