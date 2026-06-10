import { Logo } from "@/components/Logo";
import {
  LinkedInIcon,
  GitHubIcon,
  TwitterIcon,
  InstagramIcon,
} from "@/components/icons/SocialIcons";

const quickLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

const serviceLinks = [
  { href: "#services", label: "Web Apps" },
  { href: "#services", label: "Mobile Apps" },
  { href: "#services", label: "AI Agents" },
  { href: "#services", label: "AI Employees" },
  { href: "#services", label: "Digital Transformation" },
];

const socials = [
  { icon: LinkedInIcon, href: "#", label: "LinkedIn" },
  { icon: GitHubIcon, href: "#", label: "GitHub" },
  { icon: TwitterIcon, href: "#", label: "Twitter" },
  { icon: InstagramIcon, href: "#", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo size="large" />
            <p className="mt-3 text-sm text-muted">Smart Software. Real Impact.</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              End-to-end digital solutions — web, mobile, and AI — built by
              engineers who deliver real business impact.
            </p>
          </div>

          <div>
            <h4 className="font-mono-label mb-4 text-xs font-medium uppercase tracking-[0.15em] text-foreground">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-mono-label mb-4 text-xs font-medium uppercase tracking-[0.15em] text-foreground">
              Services
            </h4>
            <nav className="flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-mono-label mb-4 text-xs font-medium uppercase tracking-[0.15em] text-foreground">
              Connect
            </h4>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-text-muted transition-all hover:border-cyan-500/40 hover:text-cyan-400 hover:bg-cyan-500/5"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} SoftiLab. All rights reserved.
          </p>
          <p className="text-sm text-muted">Smart Software. Real Impact.</p>
        </div>
      </div>
    </footer>
  );
}
